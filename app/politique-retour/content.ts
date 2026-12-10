import type { Lang, LegalContent } from "../_components/LegalPage";
import { RETURN_NOTICE } from "../_lib/business";

export const RETURN_POLICY: Record<Lang, LegalContent> = {
  fr: {
    eyebrow: "Maison Amélia Ruby",
    title: "Politique de retour et garantie",
    updated: "10 décembre 2026",
    intro: [
      "AMÉLIA RUBY est une petite entreprise familiale. Les frais d'expédition et de manutention représentent des coûts importants pour nous : c'est pourquoi nous vous invitons à bien choisir votre sac (couleur, dimensions, modèle, bandoulière) avant de passer commande, et à nous écrire si vous avez la moindre question.",
      "Les conditions qui suivent sont des conditions commerciales. Elles s'ajoutent aux droits que vous accorde la loi : elles ne les remplacent pas et ne les limitent en aucune façon.",
    ],
    sections: [
      {
        heading: "En bref",
        callout: RETURN_NOTICE.fr,
      },
      {
        heading: "Aucun remboursement pour changement d'idée",
        paragraphs: [
          "Lorsque le produit reçu est conforme à sa description, aucun remboursement n'est accordé pour un changement d'idée, une erreur de sélection ou une préférence personnelle, notamment en ce qui concerne :",
        ],
        bullets: [
          "la couleur ou la teinte du cuir ;",
          "les dimensions ou la contenance du sac ;",
          "le modèle ou le style ;",
          "la longueur ou le type de bandoulière ;",
          "la façon de porter le sac ou le fait qu'il ne convienne pas à votre usage personnel ;",
          "une erreur de sélection au moment de la commande.",
        ],
        afterBullets: [
          "Dans ces situations, nous offrons uniquement un échange ou un crédit boutique, aux conditions décrites ci-dessous.",
          "Les couleurs peuvent paraître légèrement différentes d'un écran à l'autre. Le cuir étant une matière naturelle, de légères variations de teinte et de grain d'une pièce à l'autre sont normales et ne constituent pas un défaut.",
        ],
      },
      {
        heading: "Échange ou crédit boutique dans les 7 jours",
        bullets: [
          "La demande doit nous être faite par écrit dans les sept (7) jours suivant la réception de votre commande, en indiquant votre numéro de commande.",
          "Aucun retour de convenance n'est accepté sans autorisation préalable : attendez nos instructions avant d'expédier l'article. Un colis retourné sans autorisation peut être refusé.",
          "Une fois l'article reçu et inspecté, nous procédons à l'échange ou émettons un crédit boutique correspondant au prix payé pour l'article (excluant les frais d'expédition).",
          "Aucun remboursement sur le mode de paiement n'est effectué pour un retour de convenance.",
        ],
      },
      {
        heading: "État de l'article retourné",
        paragraphs: [
          "Pour être admissible à un échange ou à un crédit boutique, l'article doit être retourné non utilisé, non porté et dans son état d'origine, avec ses accessoires, ses étiquettes et son emballage protecteur.",
          "Tout article retourné fait l'objet d'une inspection avant l'émission d'un crédit ou d'un échange. Les articles présentant des taches, des coupures, des égratignures, des traces d'utilisation ou des dommages attribuables au client ne sont pas admissibles à un retour de convenance ; le cas échéant, l'article vous est réexpédié à vos frais.",
        ],
      },
      {
        heading: "Frais de retour et d'expédition",
        bullets: [
          "Pour les retours de convenance, les frais de retour et de réexpédition (envoi de l'article échangé) sont entièrement à la charge du client.",
          "Les frais d'expédition initiaux ne sont pas remboursables pour les retours de convenance.",
          "Nous vous recommandons d'utiliser un envoi avec numéro de suivi et assurance : l'article demeure sous votre responsabilité jusqu'à sa réception par nos soins.",
        ],
      },
      {
        heading: "Contrôle de qualité avant expédition",
        paragraphs: [
          "AMÉLIA RUBY est une petite entreprise familiale qui accorde une attention particulière à la qualité de ses produits. Chaque sac est minutieusement inspecté avant son expédition : nous vérifions l'état du cuir, les coutures, les fermetures, les bandoulières et les accessoires avant de placer le sac dans son emballage protecteur.",
        ],
      },
      {
        heading: "Défaut de fabrication ou dommage à la livraison",
        paragraphs: [
          "Toute réclamation concernant un défaut de fabrication ou un dommage constaté à la livraison est évaluée individuellement, conformément aux garanties légales applicables. Ces situations ne sont pas des retours de convenance : les restrictions ci-dessus ne s'y appliquent pas.",
          "Pour nous permettre de traiter rapidement votre demande, nous vous invitons à nous écrire dès que possible après la réception, en joignant votre numéro de commande ainsi que des photos claires de l'article, du défaut constaté, de l'emballage et de la boîte d'expédition. Conservez l'emballage d'origine jusqu'au règlement de votre demande.",
        ],
      },
      {
        heading: "Vos garanties légales",
        paragraphs: [
          "Tous les biens vendus par AMÉLIA RUBY bénéficient des garanties légales prévues par la Loi sur la protection du consommateur du Québec, notamment aux articles 37 et 38 : un bien doit pouvoir servir à l'usage auquel il est normalement destiné, pendant une durée raisonnable eu égard à son prix, aux dispositions du contrat et à ses conditions d'utilisation, et il doit être conforme à la description qui en est faite.",
          "Si votre produit présente un défaut ou n'est pas conforme à sa description, communiquez avec nous. Nous examinerons votre demande selon vos droits, et ce, même après l'expiration du délai de sept jours ou de notre garantie commerciale de six mois. Rien dans la présente politique ne limite les droits d'annulation, de remboursement ou les recours prévus par la loi.",
        ],
      },
      {
        heading: "Garantie commerciale de 6 mois",
        paragraphs: [
          "Nos sacs bénéficient d'une garantie commerciale de six mois contre les défauts de fabrication. Cette garantie s'ajoute aux garanties légales applicables et ne limite aucunement les droits des consommateurs prévus par la Loi sur la protection du consommateur.",
          "La garantie commerciale ne couvre pas l'usure normale, les frottements, les égratignures, les taches ou les dommages causés par une utilisation ou un entretien inadéquat. Ces exclusions visent uniquement notre garantie commerciale et n'ont aucun effet sur les garanties légales.",
        ],
      },
      {
        heading: "Achats effectués chez un détaillant",
        paragraphs: [
          "Pour tout achat effectué auprès de l'un de nos détaillants, la politique de retour du détaillant s'applique aux retours de convenance, sans limiter les garanties légales et les recours applicables.",
        ],
      },
      {
        heading: "Entrée en vigueur",
        paragraphs: [
          "La présente politique s'applique aux commandes passées sur ameliaruby.com à compter du 10 décembre 2026. Les commandes passées avant cette date demeurent régies par la politique en vigueur au moment de l'achat.",
        ],
      },
      {
        heading: "Comment procéder",
        callout:
          "« Avant tout retour, écrivez-nous avec votre numéro de commande et la raison de votre demande. Nous vous transmettrons l'autorisation et les instructions de retour. »",
      },
    ],
    contactTitle: "Une question sur un retour ?",
    contactText:
      "Écrivez-nous en précisant votre numéro de commande et la raison du retour. Pour un défaut ou un dommage, joignez des photos de l'article et de l'emballage.",
  },
  en: {
    eyebrow: "Maison Amélia Ruby",
    title: "Return & Warranty Policy",
    updated: "December 10, 2026",
    intro: [
      "AMÉLIA RUBY is a small family business. Shipping and handling costs are significant for us, which is why we encourage you to choose your bag carefully (colour, size, model, strap) before ordering, and to write to us if you have any questions.",
      "The following terms are commercial terms. They are in addition to the rights granted to you by law: they do not replace them and do not limit them in any way.",
    ],
    sections: [
      {
        heading: "At a glance",
        callout: RETURN_NOTICE.en,
      },
      {
        heading: "No refunds for change of mind",
        paragraphs: [
          "When the product received conforms to its description, no refund is given for a change of mind, a selection error or a personal preference, including with regard to:",
        ],
        bullets: [
          "the colour or shade of the leather;",
          "the size or capacity of the bag;",
          "the model or style;",
          "the length or type of strap;",
          "the way the bag is worn, or the fact that it does not suit your personal use;",
          "a selection error when ordering.",
        ],
        afterBullets: [
          "In these situations, we offer an exchange or store credit only, under the conditions described below.",
          "Colours may look slightly different from one screen to another. Leather being a natural material, slight variations in shade and grain from one piece to another are normal and are not a defect.",
        ],
      },
      {
        heading: "Exchange or store credit within 7 days",
        bullets: [
          "Requests must be made in writing within seven (7) days of receiving your order, with your order number.",
          "No change-of-mind return is accepted without prior authorization: please wait for our instructions before shipping the item. A parcel returned without authorization may be refused.",
          "Once the item has been received and inspected, we process the exchange or issue a store credit equal to the price paid for the item (excluding shipping costs).",
          "No refund to the original payment method is issued for a change-of-mind return.",
        ],
      },
      {
        heading: "Condition of the returned item",
        paragraphs: [
          "To be eligible for an exchange or store credit, the item must be returned unused, unworn and in its original condition, with its accessories, tags and protective packaging.",
          "Every returned item is inspected before a credit or exchange is issued. Items showing stains, cuts, scratches, signs of use or damage attributable to the customer are not eligible for a change-of-mind return; in that case, the item is shipped back to you at your expense.",
        ],
      },
      {
        heading: "Return and shipping costs",
        bullets: [
          "For change-of-mind returns, return and reshipping costs (shipping the exchanged item) are entirely the customer's responsibility.",
          "Original shipping costs are non-refundable for change-of-mind returns.",
          "We recommend using a tracked and insured shipping service: the item remains your responsibility until we receive it.",
        ],
      },
      {
        heading: "Quality control before shipping",
        paragraphs: [
          "AMÉLIA RUBY is a small family business that pays particular attention to the quality of its products. Every bag is carefully inspected before shipping: we check the condition of the leather, the stitching, the closures, the straps and the accessories before placing the bag in its protective packaging.",
        ],
      },
      {
        heading: "Manufacturing defect or damage on delivery",
        paragraphs: [
          "Any claim regarding a manufacturing defect or damage noticed on delivery is assessed individually, in accordance with the applicable legal warranties. These situations are not change-of-mind returns: the restrictions above do not apply to them.",
          "To help us process your request quickly, please write to us as soon as possible after receipt, with your order number and clear photos of the item, the defect, the packaging and the shipping box. Keep the original packaging until your request has been settled.",
        ],
      },
      {
        heading: "Your legal warranties",
        paragraphs: [
          "All goods sold by AMÉLIA RUBY are covered by the legal warranties provided for in Quebec's Consumer Protection Act, in particular sections 37 and 38: goods must be fit for the purposes for which goods of that kind are ordinarily used, for a reasonable length of time having regard to their price, the terms of the contract and the conditions of their use, and they must conform to the description made of them.",
          "If your product has a defect or does not conform to its description, please contact us. We will review your request in light of your rights, even after the 7-day period or our 6-month commercial warranty has ended. Nothing in this policy limits the rights of cancellation or refund, or the remedies, provided for by law.",
        ],
      },
      {
        heading: "6-month commercial warranty",
        paragraphs: [
          "Our bags come with a six-month commercial warranty against manufacturing defects. This warranty is in addition to the applicable legal warranties and in no way limits the consumer rights provided for in the Consumer Protection Act.",
          "The commercial warranty does not cover normal wear, rubbing, scratches, stains, or damage caused by improper use or care. These exclusions apply only to our commercial warranty and have no effect on the legal warranties.",
        ],
      },
      {
        heading: "Purchases made from a retailer",
        paragraphs: [
          "For any purchase made from one of our retailers, the retailer's return policy applies to change-of-mind returns, without limiting the applicable legal warranties and remedies.",
        ],
      },
      {
        heading: "Effective date",
        paragraphs: [
          "This policy applies to orders placed on ameliaruby.com on or after December 10, 2026. Orders placed before that date remain governed by the policy in effect at the time of purchase.",
        ],
      },
      {
        heading: "How to proceed",
        callout:
          "“Before any return, write to us with your order number and the reason for your request. We will send you the authorization and the return instructions.”",
      },
    ],
    contactTitle: "A question about a return?",
    contactText:
      "Write to us with your order number and the reason for the return. For a defect or damage, include photos of the item and the packaging.",
  },
};
