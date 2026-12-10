import type { Metadata } from "next";
import LegalPage from "../_components/LegalPage";
import { RETURN_POLICY } from "./content";

export const metadata: Metadata = {
  title: "Politique de retour et garantie",
  description:
    "Politique de retour et garantie Amélia Ruby : aucun remboursement pour changement d'idée, échange ou crédit boutique dans les 7 jours suivant la réception, garantie commerciale de 6 mois contre les défauts de fabrication, en plus des garanties légales prévues par la Loi sur la protection du consommateur.",
  alternates: {
    canonical: "/politique-retour",
  },
  openGraph: {
    title: "Politique de retour et garantie — Amélia Ruby",
    description:
      "Échange ou crédit boutique dans les 7 jours suivant la réception. Garantie commerciale de 6 mois, en plus des garanties légales.",
    url: "/politique-retour",
  },
};

export default function Page() {
  return <LegalPage content={RETURN_POLICY} current="returns" />;
}
