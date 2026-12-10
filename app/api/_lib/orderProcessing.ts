import sgMail from '@sendgrid/mail';
import { FieldValue } from 'firebase-admin/firestore';
import { revalidatePath } from 'next/cache';
import { getAdminDb, inventoryCollection } from '../admin/_lib/firebase';
import { BRAND_EMAIL, OWNER_EMAIL, SYSTEM_FROM_EMAIL } from './mail';
import { BUSINESS, businessAddressLine, businessContactLine, LEGAL_URLS, RETURN_NOTICE } from '../../_lib/business';

const SITE_URL = 'https://ameliaruby.com';

if (process.env.SENDGRID_API_KEY) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
}

export interface ShippingAddress {
  nom?: string | null;
  ligne1?: string | null;
  ligne2?: string | null;
  ville?: string | null;
  province?: string | null;
  codePostal?: string | null;
  pays?: string | null;
}

export interface OrderData {
  /** Identifiant unique de la commande (orderId Square) — sert de clé d'idempotence. */
  orderId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string | null;
  /** Montant total payé (taxes incl.), en dollars. */
  amount: number;
  /** Description lisible des produits (ex. "1x Sac (Noir), 2x Foulard"). */
  produits: string;
  /** Articles du panier pour décrémenter l'inventaire. */
  cartItems: Array<{ id: string; quantity: number }>;
  shippingAddress: ShippingAddress | null;
  /** "production" ou "test" (sandbox). */
  mode: string;
  /** Lien du reçu Square (remplace la facture PDF Stripe). */
  receiptUrl?: string | null;
  /** Détail des articles (prix unitaire en dollars) — pour la confirmation client. */
  lineItems?: Array<{ name: string; quantity: number; unitPrice: number }>;
  /** Ventilation du total, en dollars. */
  totals?: {
    subtotal: number;
    discount: number;
    shipping: number;
    tax: number;
    promoCode?: string | null;
  };
  /** Date de la commande (ISO). */
  orderDate?: string;
  /** Langue du site au moment de la commande. */
  lang?: 'fr' | 'en';
  /** Preuve d'acceptation de la politique de retour (case cochée au checkout). */
  returnPolicyAccepted?: { version: string; acceptedAt: string } | null;
}

// Échappe le HTML pour éviter toute injection via les champs saisis par le client.
function escapeHtml(str: any): string {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Exécute les automatisations d'une commande UNE SEULE FOIS, même si appelée
 * plusieurs fois (route de paiement + webhook, ou webhook envoyé en double par Square).
 *
 * L'idempotence est garantie par une transaction Firestore sur clients/{orderId} :
 * le premier appel qui pose le flag `traite: true` fait le travail, les suivants sortent.
 */
export async function processOrderOnce(data: OrderData): Promise<{ processed: boolean }> {
  const {
    orderId,
    customerName,
    customerEmail,
    customerPhone,
    amount,
    produits,
    cartItems,
    shippingAddress,
    mode,
    receiptUrl,
    returnPolicyAccepted,
  } = data;

  if (!customerEmail) {
    console.warn('⚠️ [Commande] Aucun courriel client — traitement ignoré.');
    return { processed: false };
  }

  const db = getAdminDb();
  const clientRef = db.collection('clients').doc(orderId);

  // --- GARDE D'IDEMPOTENCE (transaction atomique) ---
  const shouldProcess = await db.runTransaction(async (tx) => {
    const snap = await tx.get(clientRef);
    if (snap.exists && snap.data()?.traite === true) {
      return false; // déjà traité
    }
    tx.set(
      clientRef,
      {
        nom: customerName,
        email: customerEmail,
        telephone: customerPhone,
        totalDepense: amount,
        produits,
        statut: 'À préparer',
        derniereCommande: new Date().toISOString(),
        accepteNewsletter: true,
        mode,
        commandeId: orderId,
        recuUrl: receiptUrl || null,
        politiqueRetourAcceptee: returnPolicyAccepted || null,
        traite: true,
        adresseLivraison: shippingAddress
          ? {
              nom: shippingAddress.nom || customerName,
              ligne1: shippingAddress.ligne1 || null,
              ligne2: shippingAddress.ligne2 || null,
              ville: shippingAddress.ville || null,
              province: shippingAddress.province || null,
              codePostal: shippingAddress.codePostal || null,
              pays: shippingAddress.pays || null,
            }
          : null,
      },
      { merge: true }
    );
    return true;
  });

  if (!shouldProcess) {
    console.log(`↩️ [Commande ${orderId}] Déjà traitée — automatisations ignorées.`);
    return { processed: false };
  }

  console.log(`✅ [Commande ${orderId}] Client sauvegardé (${customerEmail}).`);

  // --- DÉCRÉMENTATION DE L'INVENTAIRE ---
  try {
    const inventoryRef = inventoryCollection(db);
    if (!cartItems || cartItems.length === 0) {
      console.warn('⚠️ cartItems vide, rien à décrémenter.');
    }
    for (const item of cartItems || []) {
      if (item.id && item.quantity) {
        await inventoryRef.doc(item.id).update({
          stockQuantity: FieldValue.increment(-item.quantity),
        });
        console.log(`✅ Stock réduit: ${item.id} | -${item.quantity}`);
      } else {
        console.warn('⚠️ Produit ignoré (ID ou quantité manquant):', item);
      }
    }
  } catch (invError: any) {
    console.error('❌ Erreur inventaire:', invError.message);
  }
  // Rafraîchit le catalogue pré-rendu (stock à jour sur la page d'accueil).
  try { revalidatePath('/'); } catch {}

  // --- COURRIEL DE CONFIRMATION AU CLIENT ---
  // Tient lieu d'exemplaire du contrat à distance (LPC art. 54.7) : identité
  // du commerçant, détail des biens, ventilation du prix, livraison, et renvoi
  // aux conditions de vente et à la politique de retour.
  try {
    const { html, text } = buildCustomerConfirmation(data);
    await sgMail.send({
      to: customerEmail,
      from: { email: BRAND_EMAIL, name: 'Maison Amélia Ruby' },
      replyTo: BRAND_EMAIL,
      subject: `Confirmation de votre commande — Maison Amélia Ruby`,
      text,
      html,
    });
    console.log(`✅ Courriel envoyé à ${customerEmail}`);
  } catch (emailError: any) {
    console.error('❌ Erreur courriel client:', emailError.message);
  }

  // --- NOTIFICATION À LA PROPRIÉTAIRE ---
  await sendOwnerOrderNotification(data);

  return { processed: true };
}

/**
 * Envoie la notification de nouvelle commande à la propriétaire.
 *
 * Exportée séparément pour pouvoir vérifier l'envoi (expéditeur accepté par
 * SendGrid, arrivée en boîte de réception) sans rejouer toute la commande —
 * donc sans écrire dans Firestore ni décrémenter l'inventaire.
 *
 * N'échoue jamais bruyamment : une commande payée ne doit pas être perdue
 * parce que le courriel n'est pas parti.
 */
export async function sendOwnerOrderNotification(data: OrderData): Promise<void> {
  const {
    orderId,
    customerName,
    customerEmail,
    customerPhone,
    amount,
    produits,
    shippingAddress,
    mode,
    receiptUrl,
  } = data;

  try {
    const modeLabel = mode === 'production' ? '' : ' [TEST]';
    const dateStr = new Date().toLocaleString('fr-CA', { timeZone: 'America/Toronto' });

    const addressBlock = shippingAddress
      ? `
        <p style="font-size: 10px; text-transform: uppercase; letter-spacing: 2px; color: #a8a29e; margin: 0 0 6px 0;">Adresse de livraison</p>
        <p style="font-size: 15px; margin: 0 0 18px 0; line-height: 1.6;">
          ${escapeHtml(shippingAddress.nom || customerName)}<br />
          ${escapeHtml(shippingAddress.ligne1 || '')}${shippingAddress.ligne2 ? '<br />' + escapeHtml(shippingAddress.ligne2) : ''}<br />
          ${escapeHtml(shippingAddress.ville || '')} ${escapeHtml(shippingAddress.province || '')} ${escapeHtml(shippingAddress.codePostal || '')}<br />
          ${escapeHtml(shippingAddress.pays || '')}
        </p>`
      : `<p style="font-size: 13px; color: #b91c1c; margin: 0 0 18px 0;">Aucune adresse de livraison fournie.</p>`;

    const ownerHtml = `
      <div style="font-family: 'Times New Roman', serif; max-width: 600px; margin: auto; padding: 40px 20px; color: #1C1C1C; background-color: #ffffff; border: 1px solid #f0f0f0;">
        <div style="text-align: center;">
          <h1 style="text-transform: uppercase; letter-spacing: 6px; font-weight: 300; font-size: 22px; margin-bottom: 8px;">Amélia Ruby</h1>
          <p style="text-transform: uppercase; letter-spacing: 3px; font-size: 10px; color: #999999; margin-bottom: 24px;">Paiement reçu — commande à préparer${modeLabel}</p>
          <div style="height: 1px; background-color: #C5A059; width: 50px; margin: 0 auto 30px auto;"></div>
        </div>

        <div style="text-align: center; margin-bottom: 30px;">
          <p style="font-size: 10px; text-transform: uppercase; letter-spacing: 2px; color: #a8a29e; margin: 0 0 6px 0;">Montant encaissé (taxes incl.)</p>
          <p style="font-size: 30px; margin: 0; color: #C5A059; font-weight: bold;">${amount.toFixed(2)} $ CAD</p>
          <p style="font-size: 11px; color: #999; margin: 8px 0 0 0;">${escapeHtml(dateStr)}</p>
        </div>

        <div style="background-color: #F0FDF4; border: 1px solid #BBF7D0; padding: 16px 20px; margin-bottom: 24px; text-align: center;">
          <p style="font-size: 14px; margin: 0; color: #15803D; font-weight: bold;">✅ Payé par carte via Square</p>
          <p style="font-size: 12px; margin: 6px 0 0 0; color: #166534; line-height: 1.6;">
            L'argent est déjà encaissé — rien à réclamer à la cliente.
            Le versement dans ton compte bancaire suit sous 1 à 2 jours ouvrables.
          </p>
          ${receiptUrl ? `<p style="margin: 14px 0 0 0;"><a href="${escapeHtml(receiptUrl)}" style="display: inline-block; font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: #15803D; border: 1px solid #15803D; padding: 8px 16px; text-decoration: none;">Voir le reçu Square</a></p>` : ''}
        </div>

        <div style="background-color: #FDFCFB; padding: 24px; border: 1px solid #F0F0F0; margin-bottom: 24px;">
          <p style="font-size: 10px; text-transform: uppercase; letter-spacing: 2px; color: #a8a29e; margin: 0 0 6px 0;">Produits</p>
          <p style="font-size: 16px; margin: 0 0 18px 0; line-height: 1.6;">${escapeHtml(produits) || '—'}</p>

          <p style="font-size: 10px; text-transform: uppercase; letter-spacing: 2px; color: #a8a29e; margin: 0 0 6px 0;">Client</p>
          <p style="font-size: 15px; margin: 0 0 4px 0;">${escapeHtml(customerName)}</p>
          <p style="font-size: 15px; margin: 0 0 4px 0; color: #C5A059;">${escapeHtml(customerEmail)}</p>
          <p style="font-size: 15px; margin: 0 0 18px 0;">${customerPhone ? escapeHtml(customerPhone) : 'Aucun téléphone fourni'}</p>

          ${addressBlock}
        </div>

        <p style="font-size: 11px; color: #999; text-align: center; margin: 0;">N° de commande : ${escapeHtml(orderId)}</p>
        <div style="border-top: 1px solid #f8f8f8; padding-top: 20px; margin-top: 30px; text-align: center;">
          <p style="font-size: 10px; text-transform: uppercase; letter-spacing: 2px; color: #cccccc;">Marque québécoise</p>
        </div>
      </div>
    `;

    const ownerText =
      `Paiement reçu — commande à préparer${modeLabel}\n\n` +
      `✅ Payé par carte via Square. L'argent est déjà encaissé, rien à réclamer à la cliente.\n` +
      `Le versement dans ton compte bancaire suit sous 1 à 2 jours ouvrables.\n\n` +
      `Montant encaissé : ${amount.toFixed(2)} $ CAD (taxes incl.)\n` +
      `Date : ${dateStr}\n` +
      (receiptUrl ? `Reçu Square : ${receiptUrl}\n` : '') +
      `\n` +
      `Produits : ${produits || '—'}\n\n` +
      `Client : ${customerName}\n` +
      `Courriel : ${customerEmail}\n` +
      `Téléphone : ${customerPhone || 'Aucun'}\n\n` +
      (shippingAddress
        ? `Livraison :\n${shippingAddress.nom || customerName}\n${shippingAddress.ligne1 || ''}\n${shippingAddress.ligne2 ? shippingAddress.ligne2 + '\n' : ''}${shippingAddress.ville || ''} ${shippingAddress.province || ''} ${shippingAddress.codePostal || ''}\n${shippingAddress.pays || ''}\n\n`
        : 'Aucune adresse de livraison fournie.\n\n') +
      `N° de commande : ${orderId}`;

    await sgMail.send({
      to: OWNER_EMAIL,
      // Expéditeur ≠ destinataire, sinon Gmail replie la notification et elle
      // peut passer inaperçue. Voir _lib/mail.ts.
      from: { email: SYSTEM_FROM_EMAIL, name: 'Boutique Amélia Ruby' },
      replyTo: customerEmail,
      subject: `✅ Paiement reçu${modeLabel} — ${amount.toFixed(2)} $ — ${customerName}`,
      text: ownerText,
      html: ownerHtml,
    });
    console.log(`✅ Notification envoyée à ${OWNER_EMAIL}`);
  } catch (ownerEmailError: any) {
    console.error('❌ Erreur notification propriétaire:', ownerEmailError.message);
    if (ownerEmailError.response?.body) {
      console.error('   Détail SendGrid:', JSON.stringify(ownerEmailError.response.body));
    }
  }
}

const money = (n: number) => `${n.toFixed(2)} $`;

/**
 * Construit la confirmation de commande envoyée au client (HTML + texte).
 * Exportée pour pouvoir prévisualiser le gabarit sans passer de commande.
 */
export function buildCustomerConfirmation(data: OrderData): { html: string; text: string } {
  const { orderId, customerName, amount, produits, shippingAddress, receiptUrl, lineItems, totals } = data;
  const dateStr = new Date(data.orderDate || Date.now()).toLocaleString('fr-CA', {
    timeZone: 'America/Toronto',
    dateStyle: 'long',
    timeStyle: 'short',
  });

  const row = (label: string, value: string, strong = false) => `
    <tr>
      <td style="padding: 4px 0; font-size: 13px; color: ${strong ? '#1C1C1C' : '#666'};${strong ? ' font-weight: bold;' : ''}">${label}</td>
      <td style="padding: 4px 0; font-size: 13px; text-align: right; color: ${strong ? '#C5A059' : '#666'};${strong ? ' font-weight: bold;' : ''}">${value}</td>
    </tr>`;

  const itemsHtml = lineItems && lineItems.length > 0
    ? lineItems.map((i) => row(
        `${escapeHtml(i.quantity)} × ${escapeHtml(i.name)} <span style="color:#aaa;">(${money(i.unitPrice)} ch.)</span>`,
        money(i.unitPrice * i.quantity)
      )).join('')
    : row(escapeHtml(produits) || '—', '');

  const totalsHtml = totals
    ? row('Sous-total', money(totals.subtotal)) +
      (totals.discount > 0 ? row(`Rabais${totals.promoCode ? ` (${escapeHtml(totals.promoCode)})` : ''}`, `−${money(totals.discount)}`) : '') +
      row('Livraison', totals.shipping > 0 ? money(totals.shipping) : 'Gratuite') +
      row('Taxes (TPS/TVQ/TVH)', money(totals.tax))
    : '';

  const addressHtml = shippingAddress
    ? `${escapeHtml(shippingAddress.nom || customerName)}<br />
       ${escapeHtml(shippingAddress.ligne1 || '')}${shippingAddress.ligne2 ? '<br />' + escapeHtml(shippingAddress.ligne2) : ''}<br />
       ${escapeHtml(shippingAddress.ville || '')} ${escapeHtml(shippingAddress.province || '')} ${escapeHtml(shippingAddress.codePostal || '')}<br />
       ${escapeHtml(shippingAddress.pays || '')}`
    : '—';

  const label = (txt: string) =>
    `<p style="font-size: 10px; text-transform: uppercase; letter-spacing: 2px; color: #a8a29e; margin: 24px 0 8px 0;">${txt}</p>`;

  const html = `
    <div style="font-family: 'Times New Roman', serif; max-width: 600px; margin: auto; padding: 50px 20px; color: #1C1C1C; background-color: #ffffff; border: 1px solid #f0f0f0;">
      <div style="text-align: center;">
        <h1 style="text-transform: uppercase; letter-spacing: 6px; font-weight: 300; font-size: 24px; margin-bottom: 10px;">Amélia Ruby</h1>
        <p style="text-transform: uppercase; letter-spacing: 3px; font-size: 10px; color: #999; margin-bottom: 30px;">Confirmation de commande</p>
        <div style="height: 1px; background: #C5A059; width: 50px; margin: 0 auto 30px auto;"></div>
      </div>
      <p style="font-style: italic;">Bonjour ${escapeHtml(customerName)},</p>
      <p style="line-height: 1.8;">Merci de votre commande. Votre paiement a été accepté et votre commande est en cours de préparation. Ce courriel constitue la confirmation de votre achat : nous vous invitons à le conserver.</p>
      <p style="line-height: 1.8;"><strong>Un numéro de suivi vous sera transmis</strong> par courriel dès que votre colis aura été confié à notre transporteur.</p>

      ${label('Commande')}
      <p style="font-size: 13px; margin: 0; line-height: 1.7;">N° ${escapeHtml(orderId)}<br />${escapeHtml(dateStr)}</p>

      ${label('Détail')}
      <table style="width: 100%; border-collapse: collapse;">
        ${itemsHtml}
        <tr><td colspan="2" style="border-top: 1px solid #eee; padding-top: 6px;"></td></tr>
        ${totalsHtml}
        ${row('Total payé', `${money(amount)} CAD`, true)}
      </table>

      ${label('Adresse de livraison')}
      <p style="font-size: 13px; margin: 0; line-height: 1.7;">${addressHtml}</p>

      ${label('Politique de retour')}
      <p style="font-size: 13px; margin: 0 0 10px; line-height: 1.7; padding: 12px 14px; border-left: 2px solid #C5A059; background: #faf8f3;">${escapeHtml(RETURN_NOTICE.fr)}${data.lang === 'en' ? `<br /><br /><em>${escapeHtml(RETURN_NOTICE.en)}</em>` : ''}</p>
      <p style="font-size: 13px; margin: 0; line-height: 1.7;">Nos sacs bénéficient aussi d'une garantie commerciale de 6 mois contre les défauts de fabrication, en plus des garanties légales prévues par la Loi sur la protection du consommateur. Pour un défaut ou un dommage constaté à la livraison, écrivez-nous dès que possible avec des photos de l'article et de l'emballage. Consultez nos <a href="${SITE_URL}${LEGAL_URLS.terms}" style="color: #C5A059;">conditions générales de vente</a> et notre <a href="${SITE_URL}${LEGAL_URLS.returns}" style="color: #C5A059;">politique de retour et garantie</a>.</p>

      ${receiptUrl ? `<p style="text-align: center; margin-top: 30px;"><a href="${escapeHtml(receiptUrl)}" style="color: #C5A059; font-size: 12px; letter-spacing: 2px; text-transform: uppercase;">Voir mon reçu de paiement</a></p>` : ''}

      <div style="border-top: 1px solid #f0f0f0; margin-top: 36px; padding-top: 20px; font-size: 11px; color: #999; line-height: 1.7; text-align: center;">
        ${escapeHtml(BUSINESS.legalName)} (${escapeHtml(BUSINESS.tradeName)})<br />
        ${escapeHtml(businessAddressLine())}<br />
        ${escapeHtml(businessContactLine())}
      </div>
    </div>
  `;

  const textLines = [
    `Bonjour ${customerName},`,
    '',
    'Merci de votre commande. Votre paiement a été accepté et votre commande est en cours de préparation. Conservez ce courriel : il constitue la confirmation de votre achat.',
    '',
    `Commande n° ${orderId}`,
    `Date : ${dateStr}`,
    '',
    ...(lineItems && lineItems.length > 0
      ? lineItems.map((i) => `${i.quantity} × ${i.name} (${money(i.unitPrice)} ch.) : ${money(i.unitPrice * i.quantity)}`)
      : [produits]),
    ...(totals
      ? [
          `Sous-total : ${money(totals.subtotal)}`,
          ...(totals.discount > 0 ? [`Rabais${totals.promoCode ? ` (${totals.promoCode})` : ''} : -${money(totals.discount)}`] : []),
          `Livraison : ${totals.shipping > 0 ? money(totals.shipping) : 'Gratuite'}`,
          `Taxes : ${money(totals.tax)}`,
        ]
      : []),
    `Total payé : ${money(amount)} CAD`,
    '',
    ...(shippingAddress
      ? [
          'Livraison :',
          shippingAddress.nom || customerName,
          shippingAddress.ligne1 || '',
          ...(shippingAddress.ligne2 ? [shippingAddress.ligne2] : []),
          `${shippingAddress.ville || ''} ${shippingAddress.province || ''} ${shippingAddress.codePostal || ''}`.trim(),
          shippingAddress.pays || '',
          '',
        ]
      : []),
    'Un numéro de suivi vous sera transmis dès l\'expédition.',
    '',
    'POLITIQUE DE RETOUR',
    RETURN_NOTICE.fr,
    ...(data.lang === 'en' ? ['', RETURN_NOTICE.en] : []),
    '',
    'Garantie commerciale de 6 mois contre les défauts de fabrication, en plus des garanties légales.',
    `Conditions de vente : ${SITE_URL}${LEGAL_URLS.terms}`,
    `Politique de retour et garantie : ${SITE_URL}${LEGAL_URLS.returns}`,
    ...(receiptUrl ? [`Reçu de paiement : ${receiptUrl}`] : []),
    '',
    `${BUSINESS.legalName} (${BUSINESS.tradeName})`,
    businessAddressLine(),
    businessContactLine(),
  ];

  return { html, text: textLines.join('\n') };
}
