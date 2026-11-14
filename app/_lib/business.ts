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
