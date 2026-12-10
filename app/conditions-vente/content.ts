import type { Lang, LegalContent } from "../_components/LegalPage";
import { BUSINESS, businessAddressLine } from "../_lib/business";

export const TERMS_OF_SALE: Record<Lang, LegalContent> = {
  fr: {
    eyebrow: "Maison Amélia Ruby",
    title: "Conditions générales de vente",
    updated: "10 décembre 2026",
    intro: [
      "Les présentes conditions s'appliquent aux achats effectués sur ameliaruby.com. Elles vous informent, avant votre commande, des modalités de vente, de paiement, de livraison, d'annulation et de retour.",
      "Elles ne limitent aucun des droits que vous accorde la Loi sur la protection du consommateur du Québec ou toute autre loi applicable. En cas de contradiction, la loi prévaut.",
    ],
    sections: [
      {
        heading: "Identification du commerçant",
        bullets: [
          `Nom légal : ${BUSINESS.legalName}`,
          `Nom commercial : ${BUSINESS.tradeName}`,
          `Adresse : ${businessAddressLine()}`,
          ...(BUSINESS.phone ? [`Téléphone : ${BUSINESS.phone}`] : []),
          `Courriel : ${BUSINESS.email}`,
        ],
      },
      {
        heading: "Commandes",
        paragraphs: [
          "Avant de payer, un récapitulatif vous présente chaque article commandé (nom, couleur, quantité, prix), le sous-total, les frais de livraison, les taxes et le total. Vous pouvez à tout moment revenir au panier pour modifier les quantités, retirer un article ou corriger vos coordonnées.",
          "Le contrat est conclu lorsque vous confirmez votre commande et que le paiement est accepté. Une confirmation contenant le détail de votre achat vous est ensuite envoyée par courriel ; nous vous invitons à la conserver.",
          "Si un article s'avérait indisponible après votre paiement, nous communiquerons avec vous et vous rembourserons intégralement les sommes payées pour cet article.",
        ],
      },
      {
        heading: "Prix, taxes et frais",
        paragraphs: [
          "Les prix sont affichés en dollars canadiens (CAD). Le prix affiché au moment de la commande est celui qui s'applique.",
        ],
        bullets: [
          "Taxes : pour une livraison au Canada, la TPS, la TVQ ou la TVH sont calculées selon la province de livraison et affichées avant le paiement.",
          "Livraison : des frais fixes de 18 $ s'appliquent lorsque le sous-total de la commande (avant taxes) est inférieur à 400 $. La livraison est offerte à partir de 400 $. Les frais de livraison sont taxables.",
          "Codes promotionnels : un code valide réduit le prix des articles ; il ne s'applique pas aux frais de livraison.",
          "Livraison hors du Canada : aucune taxe canadienne n'est perçue.",
        ],
      },
      {
        heading: "Paiement",
        paragraphs: [
          "Le paiement s'effectue par carte de crédit, de façon sécurisée, par l'intermédiaire de Square. Les données de votre carte sont saisies directement dans l'environnement de Square et ne sont jamais transmises à nos serveurs. Le montant total est débité au moment de la confirmation de votre commande.",
        ],
      },
      {
        heading: "Territoires desservis",
        paragraphs: [
          "Nous livrons au Canada, aux États-Unis, en France, en Belgique et en Suisse.",
        ],
      },
      {
        heading: "Livraison",
        paragraphs: [
          "Les commandes sont expédiées depuis Salaberry-de-Valleyfield, au Québec. Un numéro de suivi vous est transmis par courriel dès que votre colis est confié au transporteur.",
        ],
      },
      {
        heading: "Annulation et remboursement",
        paragraphs: [
          "Vous pouvez annuler votre commande dans les cas prévus par la Loi sur la protection du consommateur, notamment si le bien ne vous est pas livré dans les 30 jours suivant la date de livraison indiquée ou, à défaut de date, dans les 30 jours suivant la conclusion du contrat, ou si les renseignements obligatoires ne vous ont pas été communiqués.",
          "En cas d'annulation, nous vous remboursons toutes les sommes payées, y compris les frais de livraison, dans les 15 jours suivant l'annulation. Si nous ne le faisons pas, vous pouvez demander à l'émetteur de votre carte de crédit d'annuler le paiement.",
          "Avant l'expédition, vous pouvez aussi nous écrire pour demander l'annulation de votre commande ; si elle n'a pas encore été expédiée, elle vous sera remboursée intégralement.",
        ],
      },
      {
        heading: "Retours et garanties",
        paragraphs: [
          "Aucun remboursement n'est accordé pour un changement d'idée ou une préférence personnelle (couleur, dimensions, modèle, bandoulière, etc.) lorsque le produit est conforme à sa description. Nous offrons un échange ou un crédit boutique uniquement, sur demande dans les 7 jours suivant la réception et après autorisation préalable, selon les conditions de notre Politique de retour et garantie. Les frais de retour et de réexpédition sont à la charge du client, et les frais d'expédition initiaux ne sont pas remboursables pour ces retours. Nos sacs bénéficient également d'une garantie commerciale de six mois contre les défauts de fabrication.",
          "Ces conditions s'ajoutent aux garanties légales prévues par la Loi sur la protection du consommateur (notamment les articles 37 et 38), qui s'appliquent sans frais : un bien doit pouvoir servir à l'usage auquel il est normalement destiné pendant une durée raisonnable et être conforme à sa description.",
        ],
      },
      {
        heading: "Commandes personnalisées",
        paragraphs: [
          "Les esquisses produites par notre atelier virtuel sont générées par intelligence artificielle à titre illustratif. Elles ne constituent pas une confirmation de fabrication, de disponibilité ou de prix.",
          "Toute demande de création personnalisée fait l'objet d'une validation préalable par notre équipe. Avant toute commande, une proposition écrite vous précise la description de la pièce, son prix total, les taxes et frais applicables, ainsi que le délai de réalisation.",
        ],
      },
      {
        heading: "Renseignements personnels",
        paragraphs: [
          "Les renseignements recueillis lors de votre commande servent à son traitement, à sa livraison et au service après-vente. Leur traitement est décrit dans notre Politique de confidentialité.",
        ],
      },
      {
        heading: "Droit applicable",
        paragraphs: [
          "Les présentes conditions sont régies par les lois applicables au Québec. Pour toute question ou difficulté, écrivez-nous d'abord : nous ferons tout pour trouver une solution. Vous pouvez également vous adresser à l'Office de la protection du consommateur (opc.gouv.qc.ca).",
        ],
      },
    ],
    contactTitle: "Une question sur une commande ?",
    contactText:
      "Écrivez-nous en précisant votre numéro de commande. Nous vous répondrons dans les meilleurs délais.",
  },
  en: {
    eyebrow: "Maison Amélia Ruby",
    title: "Terms of Sale",
    updated: "December 10, 2026",
    intro: [
      "These terms apply to purchases made on ameliaruby.com. They inform you, before you order, of the terms of sale, payment, delivery, cancellation and return.",
      "They do not limit any of the rights granted to you by Quebec's Consumer Protection Act or any other applicable law. In the event of a conflict, the law prevails.",
    ],
    sections: [
      {
        heading: "Merchant identification",
        bullets: [
          `Legal name: ${BUSINESS.legalName}`,
          `Trade name: ${BUSINESS.tradeName}`,
          `Address: ${businessAddressLine()}`,
          ...(BUSINESS.phone ? [`Phone: ${BUSINESS.phone}`] : []),
          `Email: ${BUSINESS.email}`,
        ],
      },
      {
        heading: "Orders",
        paragraphs: [
          "Before paying, a summary shows each item ordered (name, colour, quantity, price), the subtotal, shipping costs, taxes and the total. You can go back to the cart at any time to change quantities, remove an item or correct your details.",
          "The contract is concluded when you confirm your order and the payment is accepted. A confirmation with the details of your purchase is then sent to you by email; we encourage you to keep it.",
          "Should an item turn out to be unavailable after your payment, we will contact you and fully refund the amounts paid for that item.",
        ],
      },
      {
        heading: "Prices, taxes and fees",
        paragraphs: [
          "Prices are shown in Canadian dollars (CAD). The price displayed at the time of the order is the price that applies.",
        ],
        bullets: [
          "Taxes: for delivery in Canada, GST, QST or HST are calculated according to the province of delivery and shown before payment.",
          "Shipping: a flat fee of $18 applies when the order subtotal (before taxes) is under $400. Shipping is free from $400. Shipping fees are taxable.",
          "Promo codes: a valid code reduces the price of the items; it does not apply to shipping fees.",
          "Delivery outside Canada: no Canadian taxes are charged.",
        ],
      },
      {
        heading: "Payment",
        paragraphs: [
          "Payment is made by credit card, securely, through Square. Your card details are entered directly in Square's environment and are never sent to our servers. The total amount is charged when you confirm your order.",
        ],
      },
      {
        heading: "Areas served",
        paragraphs: [
          "We deliver to Canada, the United States, France, Belgium and Switzerland.",
        ],
      },
      {
        heading: "Delivery",
        paragraphs: [
          "Orders are shipped from Salaberry-de-Valleyfield, Quebec. A tracking number is emailed to you as soon as your parcel is handed to the carrier.",
        ],
      },
      {
        heading: "Cancellation and refund",
        paragraphs: [
          "You may cancel your order in the cases provided for by the Consumer Protection Act, in particular if the goods are not delivered within 30 days after the delivery date indicated or, if no date was given, within 30 days after the contract was concluded, or if the mandatory information was not disclosed to you.",
          "In the event of cancellation, we refund all amounts paid, including shipping fees, within 15 days of the cancellation. If we fail to do so, you may ask your credit card issuer to cancel the payment.",
          "Before shipment, you may also write to us to request the cancellation of your order; if it has not yet been shipped, it will be fully refunded.",
        ],
      },
      {
        heading: "Returns and warranties",
        paragraphs: [
          "No refund is given for a change of mind or personal preference (colour, size, model, strap, etc.) when the product conforms to its description. We offer an exchange or store credit only, on request within 7 days of receipt and with prior authorization, under the terms of our Return & Warranty Policy. Return and reshipping costs are the customer's responsibility, and original shipping costs are non-refundable for these returns. Our bags also come with a six-month commercial warranty against manufacturing defects.",
          "These terms are in addition to the legal warranties provided for in the Consumer Protection Act (in particular sections 37 and 38), which apply at no cost: goods must be fit for their ordinary use for a reasonable length of time and conform to their description.",
        ],
      },
      {
        heading: "Custom orders",
        paragraphs: [
          "The sketches produced by our virtual atelier are generated by artificial intelligence for illustrative purposes. They do not constitute a confirmation of manufacturing, availability or price.",
          "Any custom creation request is subject to prior validation by our team. Before any order, a written proposal specifies the description of the piece, its total price, applicable taxes and fees, and the production time.",
        ],
      },
      {
        heading: "Personal information",
        paragraphs: [
          "The information collected with your order is used to process it, deliver it and provide after-sales service. Its handling is described in our Privacy Policy.",
        ],
      },
      {
        heading: "Governing law",
        paragraphs: [
          "These terms are governed by the laws applicable in Quebec. For any question or issue, please write to us first: we will do our best to find a solution. You may also contact the Office de la protection du consommateur (opc.gouv.qc.ca).",
        ],
      },
    ],
    contactTitle: "A question about an order?",
    contactText:
      "Write to us with your order number. We will reply as soon as possible.",
  },
};
