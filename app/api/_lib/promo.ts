import { getAdminDb } from '../admin/_lib/firebase';

/**
 * Valide un code promo dans Firestore et retourne le % de rabais applicable.
 * Retourne null si le code est absent, inactif, expiré ou épuisé.
 */
export async function resolvePromo(rawCode: string | undefined) {
  if (!rawCode) return null;
  const code = rawCode.trim().toUpperCase();
  if (!code) return null;

  const db = getAdminDb();
  const snap = await db.collection('promoCodes').doc(code).get();
  if (!snap.exists) return null;

  const p = snap.data() as any;
  if (p.active === false || p.hidden === true) return null;

  const nowSec = Math.floor(Date.now() / 1000);
  if (p.expiresAt && Number(p.expiresAt) < nowSec) return null;
  if (p.maxRedemptions && Number(p.timesRedeemed || 0) >= Number(p.maxRedemptions)) return null;

  const percentOff = Number(p.percentOff);
  if (!Number.isFinite(percentOff) || percentOff <= 0) return null;

  return { code, percentOff };
}

