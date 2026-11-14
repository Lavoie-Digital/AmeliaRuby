import { NextResponse } from 'next/server';
import { resolvePromo } from '../_lib/promo';

export const dynamic = 'force-dynamic';

/**
 * Valide un code promo AVANT le paiement, afin que le récapitulatif affiche le
 * rabais et le total exact qui sera débité (LPC art. 54.4 : prix total
 * présenté au consommateur avant la conclusion du contrat).
 * La route /api/checkout revalide le code côté serveur au moment du paiement.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const code = typeof body.code === 'string' ? body.code.slice(0, 64) : '';
    const promo = await resolvePromo(code);
    if (!promo) {
      return NextResponse.json({ valid: false }, { status: 404 });
    }
    return NextResponse.json({ valid: true, code: promo.code, percentOff: promo.percentOff });
  } catch (error) {
    console.error('Erreur validation code promo:', error instanceof Error ? error.message : error);
    return NextResponse.json({ valid: false, error: 'Erreur serveur' }, { status: 500 });
  }
}
