import type { Metadata } from "next";
import LegalPage from "../_components/LegalPage";
import { TERMS_OF_SALE } from "./content";

export const metadata: Metadata = {
  title: "Conditions générales de vente",
  description:
    "Conditions générales de vente Amélia Ruby : commandes, paiement, prix et taxes, frais et délais de livraison, territoires desservis, annulation, retours et garanties légales.",
  alternates: {
    canonical: "/conditions-vente",
  },
  openGraph: {
    title: "Conditions générales de vente — Amélia Ruby",
    description:
      "Modalités de commande, de paiement, de livraison, d'annulation et de retour des achats sur ameliaruby.com.",
    url: "/conditions-vente",
  },
};

export default function Page() {
  return <LegalPage content={TERMS_OF_SALE} current="terms" />;
}
