/**
 * Identification du commerçant — source unique pour le site, le parcours de
 * commande et les courriels de confirmation.
 *
 * Exigé par la Loi sur la protection du consommateur (art. 54.4 a) : le nom,
 * l'adresse, le téléphone et le courriel du commerçant doivent être présentés
 * au consommateur AVANT la conclusion du contrat à distance, puis reproduits
 * dans la confirmation de commande (art. 54.7).
 *
 * ⚠️ Le téléphone est exigé par l'art. 54.4 a) : le renseigner dès que possible.
 * Tant qu'il est vide, il n'est simplement pas affiché.
 */
export const BUSINESS = {
  /** Nom légal de l'entreprise vendeuse (tel qu'inscrit au Registraire des entreprises). */
  legalName: "Amélie Purtell",
  /** Nom commercial affiché. */
  tradeName: "Amélia Ruby",
  address: {
    street: "51, rue Grand-Île",
    city: "Salaberry-de-Valleyfield",
    province: "QC",
    postalCode: "J6S 3L9",
    country: "Canada",
  },
  /** Numéro de téléphone du service à la clientèle. */
  phone: "",
  email: "info@ameliaruby.com",
} as const;

export function businessAddressLine(): string {
  const a = BUSINESS.address;
  return `${a.street}, ${a.city} (${a.province}) ${a.postalCode}, ${a.country}`;
}

/** Téléphone et courriel, en omettant le téléphone s'il n'est pas renseigné. */
export function businessContactLine(): string {
  return [BUSINESS.phone, BUSINESS.email].filter(Boolean).join(" · ");
}

/** URL des pages légales (référencées par le checkout et les courriels). */
export const LEGAL_URLS = {
  terms: "/conditions-vente",
  returns: "/politique-retour",
  privacy: "/politique-confidentialite",
} as const;

/**
 * Version de la politique de retour en vigueur. Elle s'applique aux commandes
 * passées à partir de cette date ; les commandes antérieures restent régies
 * par la version précédente. Enregistrée avec chaque commande comme preuve
 * d'acceptation.
 */
export const RETURN_POLICY_VERSION = '2026-12-10';

/**
 * Mention de retour reproduite sur le récapitulatif de commande, la case
 * d'acceptation et le courriel de confirmation (qui tient lieu de facture).
 */
export const RETURN_NOTICE = {
  fr: "Aucun remboursement pour changement d'idée ou préférence personnelle. Échange ou crédit boutique uniquement dans les sept jours suivant la réception, sous réserve des conditions de retour. Les frais de retour et de réexpédition sont à la charge du client. Les frais d'expédition initiaux ne sont pas remboursables pour les retours de convenance. Les garanties et recours légaux demeurent applicables.",
  en: 'No refunds for change of mind or personal preference. Exchange or store credit only within seven days of receipt, subject to the return conditions. Return and reshipping costs are the customer’s responsibility. Original shipping costs are non-refundable for change-of-mind returns. Legal warranties and remedies remain applicable.',
} as const;
