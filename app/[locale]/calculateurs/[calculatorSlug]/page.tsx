import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FrenchCalculator } from "@/components/calculators/FrenchCalculators";
import { PageCTA } from "@/components/PageCTA";
import { frenchCalculators, frenchCalculatorSlugs, type FrenchCalculatorSlug } from "@/lib/calculators";
import { buildWhatsAppUrl, siteUrl } from "@/lib/i18n";
import { bituahLeumiFaq } from "@/lib/tax/bituahLeumiSources";
import { pensiaHovaFaq } from "@/lib/tax/pensiaHovaSources";

type PageProps = {
  params: Promise<{ locale: string; calculatorSlug: string }>;
};

const metaBySlug: Record<FrenchCalculatorSlug, { title: string; description: string; keywords: string[] }> = {
  "exoneration-ole-hadash-2026": {
    title: "Calculateur d’exonération fiscale — Alyah 2026 | Israël",
    description: "Pour les Olim Hadashim ayant fait leur Alyah entre le 5 novembre 2025 et le 31 décembre 2026 : estimation conditionnelle des revenus professionnels exonérés en 2026–2030.",
    keywords: ["calculateur exonération Olé Hadash", "Olim Hadashim 2026", "פטור ממס", "Mass Hachnassa Israël"]
  },
  "simulateur-fiscal-independant-israel": {
    title: "Simulateur impôt Israël 2026 — indépendant : Mass Hachnassa, Bitouah Leumi, pension",
    description: "Simulateur fiscal indépendant Israël 2026 : estimez ensemble l’impôt sur le revenu, les cotisations Bitouah Leumi, la Pensia Hova et le revenu disponible.",
    keywords: ["simulateur impôt israël", "simulateur fiscal indépendant Israël 2026", "Esek Zair", "Bitouah Leumi indépendant", "Pensia Hova"]
  },
  "pensia-hova-independant": {
    title: "Calculateur Pensia Hova indépendant 2026 | Pension obligatoire Israël",
    description: "Estimez la pension obligatoire des indépendants en Israël : bénéfice annuel, âge, première immatriculation, cotisations salariées et montant restant à déposer en 2026.",
    keywords: ["Pensia Hova indépendant", "pension obligatoire Israël 2026", "פנסיה חובה לעצמאים", "calculateur pension indépendant"]
  },
  "ehzer-mass": {
    title: "Calculateur Ehzer Mass / החזר מס | Pré-diagnostic remboursement impôt Israël",
    description:
      "Pré-diagnostic Ehzer Mass / החזר מס : identifiez les situations qui peuvent justifier une vérification de remboursement d’impôt en Israël.",
    keywords: ["calculateur Ehzer Mass", "remboursement impôt Israël", "החזר מס Israël"]
  },
  "bituah-leumi-independant": {
    title: "Calculateur Bitouah Leumi indépendant 2026 | Statut et cotisations",
    description:
      "Calculez votre statut Bitouah Leumi et vos cotisations 2026 : bénéfice annuel, heures, salaire éventuel, déduction de 52 % et détail assurance nationale / santé.",
    keywords: ["Bitouah Leumi indépendant", "עצמאי שאינו עונה להגדרה", "calculateur ביטוח לאומי"]
  },
  "ole-hadash-nekoudot-zikouy": {
    title: "Calculateur נקודות זיכוי olé hadash | Israël 2026",
    description: "Estimez les נקודות זיכוי liées au statut d’olé hadash selon la date d’alyah et l’année fiscale.",
    keywords: ["נקודות זיכוי עולה חדש", "olé hadash fiscalité Israël", "points de crédit Israël"]
  },
  "nekoudot-zikouy": {
    title: "Calculateur valeur נקודות זיכוי | Israël 2026",
    description: "Calculez la valeur annuelle et mensuelle estimée de vos נקודות זיכוי.",
    keywords: ["נקודות זיכוי", "valeur point crédit Israël", "calculateur impôt Israël"]
  },
  "nekoudot-zikouy-enfants": {
    title: "Nekoudot Zikouy : enfants + points de base | Calculateur Israël",
    description:
      "Estimez vos points enfants et les 2,25 ou 2,75 points de base d’un résident israélien éligible, pour les années fiscales 2024, 2025 et 2026.",
    keywords: [
      "Nekoudot Zikouy enfants",
      "נקודות זיכוי ילדים",
      "טופס 101 enfants",
      "points de crédit enfants Israël"
    ]
  },
  "salaire-brut-net-israel": {
    title: "Calculateur salaire brut net Israël | Estimation 2026",
    description: "Estimez votre salaire net mensuel en Israël à partir du brut, des נקודות זיכוי et des retenues principales.",
    keywords: ["calculateur salaire brut net Israël", "salaire net Israël", "מס הכנסה salaire"]
  },
  "impot-revenu-israel": {
    title: "Calculateur impôt sur le revenu Israël | Tranches 2026",
    description: "Estimez votre impôt sur le revenu en Israël selon les tranches 2026 et vos נקודות זיכוי.",
    keywords: ["calculateur impôt Israël", "tranches impôt Israël 2026", "מס הכנסה"]
  },
  "impot-revenus-locatifs-israel": {
    title: "Calculateur revenus locatifs Israël : choisir le bon Massloul Mass",
    description:
      "Comparez les 3 régimes d’imposition des loyers résidentiels en Israël : Massloul Ptor, 10 % ou Massloul Mass Shouli. Simulation indicative et explication claire.",
    keywords: [
      "calculateur revenus locatifs Israël",
      "Massloul Mass loyers",
      "impôt loyers Israël",
      "Massloul Ptor",
      "Massloul 10 %",
      "Massloul Mass Shouli"
    ]
  }
};

const relatedContentByCalculator: Partial<Record<FrenchCalculatorSlug, Array<{ href: string; label: string; text: string }>>> = {
  "simulateur-fiscal-independant-israel": [
    { href: "/fr/calculateurs/bituah-leumi-independant", label: "Bitouah Leumi indépendant", text: "Vérifier les cotisations sociales et leur coordination avec le salaire." },
    { href: "/fr/calculateurs/pensia-hova-independant", label: "Pensia Hova indépendant", text: "Examiner l’obligation de retraite et les versements déjà effectués." },
    { href: "/fr/calculateurs/ole-hadash-nekoudot-zikouy", label: "Points Nekoudot Zikouy olé hadash", text: "Les crédits olé sont distincts de l’exonération de revenus." },
    { href: "/fr/calculateurs/exoneration-ole-hadash-2026", label: "Exonération Olé Hadash 2026", text: "Vérifier les revenus professionnels potentiellement éligibles." },
    { href: "/fr/guides/ouvrir-entreprise-israel", label: "Ouvrir une entreprise en Israël", text: "Comparer Esek Patur, Esek Mourche, Esek Zair et société avant de facturer." },
    { href: "/fr/hahzar-mas-remboursement-impot-israel", label: "Lire la page Ehzer Mass", text: "Vous étiez salarié avant ou en parallèle ? Un ehzer mass peut parfois être vérifié, sans garantie de remboursement." }
  ],
  "exoneration-ole-hadash-2026": [
    { href: "/fr/guides/reforme-fiscale-olim-hadashim-2026", label: "Guide de la réforme Olim Hadashim 2026", text: "Conditions, revenus couverts et démarches administratives." },
    { href: "/fr/calculateurs/ole-hadash-nekoudot-zikouy", label: "Nekoudot Zikouy olé hadash", text: "Les points de crédit sont distincts de l’exonération de revenu." },
    { href: "/fr/calculateurs/bituah-leumi-independant", label: "Bitouah Leumi indépendant", text: "Les cotisations sociales restent à examiner séparément." },
    { href: "/fr/calculateurs/pensia-hova-independant", label: "Pensia Hova indépendant", text: "La retraite obligatoire ne disparaît pas avec l’exonération." },
    { href: "/fr/calculateurs/impot-revenu-israel", label: "Mass Hachnassa", text: "Un outil séparé, à ne pas confondre avec le revenu exonéré." },
    { href: "/fr/ressources", label: "Ressources fiscales", text: "Guides et outils pour préparer votre dossier." }
  ],
  "pensia-hova-independant": [
    { href: "/fr/calculateurs/simulateur-fiscal-independant-israel", label: "Simulateur fiscal complet 2026", text: "Rassembler les estimations d’impôt, de cotisations sociales et de retraite obligatoire." },
    { href: "/fr/calculateurs/bituah-leumi-independant", label: "Bitouah Leumi indépendant", text: "La pension obligatoire et les cotisations sociales suivent des règles distinctes." },
    { href: "/fr/guides/ouvrir-entreprise-israel", label: "Ouvrir une entreprise en Israël", text: "Préparer les obligations fiscales et sociales de votre activité." },
    { href: "/fr/ressources", label: "Ressources fiscales", text: "Retrouver les guides et outils pratiques." }
  ],
  "ehzer-mass": [
    {
      href: "/fr/guides/declaration-fiscale-israel",
      label: "Déclaration fiscale en Israël",
      text: "Distinguer une demande de remboursement d’une obligation de déclaration annuelle."
    },
    {
      href: "/fr/cas-reels",
      label: "Voir les cas pratiques",
      text: "Situations anonymisées pour comprendre les points à vérifier avant une démarche fiscale."
    },
    {
      href: "/fr/hahzar-mas-remboursement-impot-israel",
      label: "Lire la page Ehzer Mass",
      text: "Comprendre les situations qui peuvent justifier une vérification, sans garantie de remboursement."
    }
  ],
  "bituah-leumi-independant": [
    {
      href: "/fr/calculateurs/simulateur-fiscal-independant-israel",
      label: "Simulateur fiscal complet 2026",
      text: "Mettre en regard impôt sur le revenu, cotisations sociales et pension obligatoire."
    },
    {
      href: "/fr/guides/ouvrir-entreprise-israel",
      label: "Ouvrir une entreprise",
      text: "Comparer Esek Patur, Esek Mourche, Esek Zair et société avant de facturer."
    },
    {
      href: "/fr/guides/esek-zair-israel-reforme",
      label: "Lire le guide עסק זעיר",
      text: "Clarifier la différence entre activité indépendante, régime simplifié et obligations de ביטוח לאומי."
    }
  ],
  "ole-hadash-nekoudot-zikouy": [
    {
      href: "/fr/guides/reforme-fiscale-olim-hadashim-2026",
      label: "Réforme fiscale Olim 2026",
      text: "Distinguer les points de crédit olé hadash de la nouvelle exonération sur certains revenus professionnels israéliens."
    },
    {
      href: "/fr/guides/declaration-fiscale-israel",
      label: "Déclaration fiscale",
      text: "Vérifier si une déclaration annuelle reste nécessaire malgré les avantages liés à l’alyah."
    }
  ],
  "salaire-brut-net-israel": [
    {
      href: "/fr/hahzar-mas-remboursement-impot-israel",
      label: "Lire la page Ehzer Mass",
      text: "Un changement de salaire, d’employeur ou de נקודות זיכוי peut parfois justifier une vérification."
    },
    {
      href: "/fr/calculateurs/nekoudot-zikouy-enfants",
      label: "Calculer les points enfants",
      text: "Les points liés aux enfants peuvent modifier l’impôt prélevé sur la fiche de paie."
    }
  ],
  "impot-revenu-israel": [
    {
      href: "/fr/guides/declaration-fiscale-israel",
      label: "Déclaration fiscale",
      text: "Comprendre les situations où une estimation d’impôt doit être suivie d’une déclaration ou d’une vérification."
    },
    {
      href: "/fr/guides/ouvrir-entreprise-israel",
      label: "Créer une activité",
      text: "Si le revenu vient d’une activité indépendante, le cadre fiscal et social doit être choisi avant de facturer."
    },
    {
      href: "/fr/calculateurs/nekoudot-zikouy-enfants",
      label: "Calculer les points enfants",
      text: "Ajoutez les Nekoudot Zikouy liées aux enfants à votre estimation d’impôt."
    }
  ],
  "nekoudot-zikouy": [
    {
      href: "/fr/calculateurs/nekoudot-zikouy-enfants",
      label: "Calculateur enfants",
      text: "Estimer les points enfants avant de convertir les נקודות זיכוי en valeur mensuelle ou annuelle."
    }
  ],
  "nekoudot-zikouy-enfants": [
    {
      href: "/fr/calculateurs/nekoudot-zikouy",
      label: "Valeur des נקודות זיכוי",
      text: "Comprendre la valeur annuelle et mensuelle d’un point de crédit."
    },
    {
      href: "/fr/calculateurs/salaire-brut-net-israel",
      label: "Calculateur salaire",
      text: "Vérifier l’effet estimatif des points sur une fiche de paie israélienne."
    },
    {
      href: "/fr/guides/nekoudot-zikouy-milouim-2026",
      label: "Guide מילואים 2026",
      text: "Ne pas confondre les points enfants avec les droits éventuels liés aux jours de מילואים."
    }
  ],
  "impot-revenus-locatifs-israel": [
    {
      href: "/fr/guides/declaration-fiscale-israel",
      label: "Déclaration fiscale",
      text: "Les revenus locatifs peuvent modifier l’obligation de déclaration ou les documents à préparer."
    },
    {
      href: "/fr/guides/revenus-locatifs-israel-masloulei-mas",
      label: "Lire le guide revenus locatifs",
      text: "Comprendre les trois Massloulim Mass avant de choisir une route fiscale pour vos loyers."
    },
    {
      href: "/fr/cas-reels/revenus-locatifs-choix-massloul-mass",
      label: "Voir le cas pratique",
      text: "Un exemple anonymisé où la route la plus simple devait être comparée aux autres options."
    }
  ]
};

const rentalIncomeFaq = [
  {
    question: "Dois-je déclarer mes loyers en Israël ?",
    answer:
      "Les loyers résidentiels doivent être examinés selon le montant, le type de location, le Massloul Mass choisi et votre situation personnelle."
  },
  {
    question: "Le Massloul 10 % est-il toujours le plus simple ?",
    answer:
      "Il peut être simple dans certains dossiers, mais il n’est pas toujours le plus avantageux. Les dépenses, les autres revenus et l’âge peuvent changer l’analyse."
  },
  {
    question: "Les dépenses sont-elles déductibles ?",
    answer:
      "Elles peuvent être pertinentes dans le Massloul Mass Shouli, mais leur traitement fiscal doit être vérifié selon les documents et la nature des dépenses."
  },
  {
    question: "Peut-on changer de Massloul Mass ?",
    answer:
      "Cela dépend des années concernées, des déclarations déjà faites et des règles applicables. Une vérification personnalisée est recommandée avant d’agir."
  },
  {
    question: "Que faire si je loue sur Airbnb ou Booking ?",
    answer:
      "La location courte durée peut être traitée différemment d’une location résidentielle classique. Ce calculateur n’est pas conçu pour ces situations."
  },
  {
    question: "Que faire si je possède plusieurs appartements ?",
    answer:
      "Plusieurs biens peuvent nécessiter une analyse plus détaillée, notamment pour vérifier les seuils, les obligations et la route fiscale adaptée."
  }
];

const childCreditFaq = [
  {
    question: "Que calcule ce calculateur Nekoudot Zikouy enfants ?",
    answer:
      "Il additionne les points liés aux enfants et les points de base du résident israélien éligible : 2,25 pour un père, 2,75 pour une mère, demi-point féminin inclus. Les deux composantes sont affichées séparément, pour 2024, 2025 et 2026."
  },
  {
    question: "La valeur affichée est-elle un remboursement garanti ?",
    answer:
      "Non. Les Nekoudot Zikouy réduisent l’impôt dû. Si l’impôt est inférieur à la valeur des points, une partie peut ne pas être utilisée."
  },
  {
    question: "Pourquoi les situations particulières ne sont-elles pas calculées ?",
    answer:
      "Les situations de parent isolé, garde partagée, enfant en situation de handicap ou autres cas particuliers nécessitent une vérification personnalisée."
  },
  {
    question: "Faut-il mettre à jour le טופס 101 ?",
    answer:
      "Pour les salariés, les informations familiales doivent généralement être correctement déclarées dans le טופס 101 afin que la paie applique les points pertinents."
  },
  {
    question: "Puis-je utiliser ce calculateur pour les droits מילואים ?",
    answer:
      "Non. Les droits éventuels liés aux jours de מילואים suivent des règles distinctes et doivent être vérifiés séparément avec l’attestation officielle."
  }
];

function getRentalIncomeFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: rentalIncomeFaq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer
      }
    }))
  };
}

function getChildCreditFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: childCreditFaq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer
      }
    }))
  };
}

function ChildCreditSeoContent() {
  return (
    <section className="bg-white px-5 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
        <div className="grid gap-5">
          <article className="rounded-md border border-line bg-white p-6 shadow-soft">
            <p className="text-base leading-8 text-slate-600">
              En Israël, les Nekoudot Zikouy liées aux enfants peuvent réduire le Mass Hachnassa dû par un parent. Le
              calcul dépend notamment de l’année fiscale, de l’âge fiscal de chaque enfant et du profil parent.
            </p>
          </article>

          <article className="rounded-md border border-line bg-white p-6 shadow-soft">
            <h2 className="text-2xl font-semibold text-ink">Comment sont estimés les points enfants ?</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Le calculateur utilise l’année fiscale moins l’année de naissance pour obtenir l’âge fiscal. Il applique
              ensuite le barème standard Père ou Mère pour les années 2024, 2025 et 2026 et ajoute les points de base
              du résident éligible (2,25 ou 2,75, demi-point féminin déjà inclus). Ne les ajoutez pas une seconde fois
              dans le calculateur de salaire ou de Mass. Les situations familiales
              particulières ne sont pas calculées automatiquement.
            </p>
          </article>

          <article className="rounded-md border border-line bg-white p-6 shadow-soft">
            <h2 className="text-2xl font-semibold text-ink">Pourquoi le טופס 101 est important</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Pour un salarié, une erreur ou une information manquante dans le טופס 101 peut empêcher l’application correcte
              des points sur la paie. Une revue peut aussi être utile dans une déclaration annuelle, notamment si la
              situation familiale a changé.
            </p>
          </article>

          <article className="rounded-md border border-line bg-white p-6 shadow-soft">
            <h2 className="text-2xl font-semibold text-ink">Ce que ce calculateur ne vérifie pas</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Il ne calcule pas les droits liés à un parent isolé, une garde partagée, un enfant en situation de handicap,
              un olé hadash, les מילואים, la résidence fiscale ou d’autres crédits personnels. Ces éléments peuvent changer
              le résultat réel et doivent être vérifiés séparément.
            </p>
          </article>

          <article className="rounded-md border border-line bg-white p-6 shadow-soft">
            <h2 className="text-2xl font-semibold text-ink">Questions fréquentes</h2>
            <div className="mt-5 grid gap-3">
              {childCreditFaq.map((item) => (
                <details key={item.question} className="group rounded-md border border-line bg-paper p-4">
                  <summary className="cursor-pointer text-sm font-semibold leading-6 text-ink">{item.question}</summary>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{item.answer}</p>
                </details>
              ))}
            </div>
          </article>
        </div>

        <aside className="rounded-md border border-sky/25 bg-mint p-5 shadow-glow lg:sticky lg:top-28">
          <h2 className="text-xl font-semibold text-ink">Vos points sont-ils appliqués ?</h2>
          <p className="mt-3 text-sm leading-7 text-slate-700">
            Une vérification du טופס 101, des fiches de paie ou de la déclaration annuelle peut éviter un impôt trop élevé.
          </p>
          <a
            href={buildWhatsAppUrl(
              "Bonjour Eliezer, je souhaite vérifier mes Nekoudot Zikouy liées à mes enfants et m’assurer qu’elles sont correctement appliquées dans mon טופס 101 ou ma déclaration fiscale."
            )}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full blue-gradient px-5 text-sm font-semibold text-white shadow-glow"
          >
            Vérifier mes Nekoudot Zikouy
          </a>
        </aside>
      </div>
    </section>
  );
}

function BituahLeumiSeoContent() {
  return (
    <section className="bg-white px-5 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl divide-y divide-line">
        {bituahLeumiFaq.map((item) => (
          <article key={item.question} className="py-6">
            <h2 className="text-xl font-semibold text-ink">{item.question}</h2>
            <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-600">{item.answer}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function RentalIncomeSeoContent() {
  return (
    <section className="bg-white px-5 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
        <div className="grid gap-5">
          <article className="rounded-md border border-line bg-white p-6 shadow-soft">
            <p className="text-base leading-8 text-slate-600">
              Si vous louez un appartement résidentiel en Israël, vous pouvez être concerné par plusieurs Massloulim Mass :
              le Massloul Ptor, le Massloul 10 % ou le Massloul Mass Shouli. Le bon choix dépend du montant du loyer, de
              vos revenus, de vos dépenses et de votre situation personnelle.
            </p>
          </article>

          <article className="rounded-md border border-line bg-white p-6 shadow-soft">
            <h2 className="text-2xl font-semibold text-ink">
              Quels sont les 3 Massloulim Mass pour les revenus locatifs en Israël ?
            </h2>
            <div className="mt-5 grid gap-4">
              <div>
                <h3 className="text-lg font-semibold text-ink">1. Massloul Ptor (מסלול פטור)</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Cette route peut permettre une exemption totale ou partielle lorsque les loyers résidentiels restent dans
                  les plafonds applicables. Le plafond change et doit être vérifié chaque année.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-ink">2. Massloul 10 %</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Cette route consiste généralement à payer 10 % du loyer brut. Elle peut être simple, mais les dépenses ne
                  sont généralement pas déduites dans ce Massloul.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-ink">3. Massloul Mass Shouli (מסלול מס שולי)</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Les loyers ou le profit locatif peuvent être imposés selon la tranche marginale de Mass Hachnassa. Cette
                  route peut être pertinente avec des dépenses élevées, des revenus faibles ou une situation personnelle
                  particulière.
                </p>
              </div>
            </div>
          </article>

          <article className="rounded-md border border-line bg-white p-6 shadow-soft">
            <h2 className="text-2xl font-semibold text-ink">Comment choisir le bon Massloul Mass ?</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Il faut comparer le loyer mensuel, les autres revenus, les intérêts d’emprunt, les dépenses de réparation,
              l’âge du propriétaire, le nombre de biens et la nature de la location. Une location courte durée sur Airbnb ou
              Booking peut sortir du cadre de ce calculateur.
            </p>
          </article>

          <article className="rounded-md border border-line bg-white p-6 shadow-soft">
            <h2 className="text-2xl font-semibold text-ink">Pourquoi une simulation ne suffit pas toujours ?</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Les seuils changent, les documents comptent, certaines dépenses nécessitent une revue et la structure de
              propriété peut modifier l’analyse. Le résultat doit donc être compris comme une simulation indicative, à
              vérifier selon votre dossier.
            </p>
          </article>

          <article className="rounded-md border border-line bg-white p-6 shadow-soft">
            <h2 className="text-2xl font-semibold text-ink">Questions fréquentes</h2>
            <div className="mt-5 grid gap-3">
              {rentalIncomeFaq.map((item) => (
                <details key={item.question} className="group rounded-md border border-line bg-paper p-4">
                  <summary className="cursor-pointer text-sm font-semibold leading-6 text-ink">{item.question}</summary>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{item.answer}</p>
                </details>
              ))}
            </div>
          </article>
        </div>

        <aside className="rounded-md border border-sky/25 bg-mint p-5 shadow-glow lg:sticky lg:top-28">
          <h2 className="text-xl font-semibold text-ink">Besoin de vérifier vos revenus locatifs ?</h2>
          <p className="mt-3 text-sm leading-7 text-slate-700">
            Contactez Eliezer pour vérifier le Massloul Mass adapté à votre situation.
          </p>
          <a
            href={buildWhatsAppUrl(
              "Bonjour Eliezer, je loue un bien en Israël et je souhaite vérifier quel Massloul Mass est le plus avantageux pour mes revenus locatifs."
            )}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full blue-gradient px-5 text-sm font-semibold text-white shadow-glow"
          >
            Faire vérifier mes revenus locatifs
          </a>
        </aside>
      </div>
    </section>
  );
}

const simulatorFaq = [
  {
    question: "Quelle est la différence entre Esek Patur, Esek Mourche et Esek Zair ?",
    answer:
      "Esek Patur et Esek Mourche relèvent de la TVA : le premier ne facture généralement pas de TVA sous le plafond applicable, le second la facture et la déclare. Esek Zair est un régime distinct, côté impôt sur le revenu, avec un forfait de dépenses de 30 % sous conditions et un plafond de chiffre d’affaires de 122 833 ₪ en 2026. Ce simulateur compare le régime classique et Esek Zair ; il ne détermine pas votre statut TVA."
  },
  {
    question: "À quelle fréquence un indépendant paie-t-il ses acomptes ?",
    answer:
      "En pratique, les acomptes de Mass Hachnassa et les cotisations Bitouah Leumi sont généralement versés par échéances régulières dans l’année, puis régularisés après la déclaration annuelle. La périodicité et les montants exacts dépendent de votre dossier auprès de chaque administration : ce simulateur estime un total annuel, pas un échéancier."
  },
  {
    question: "Le simulateur tient-il compte d’un salaire en parallèle de l’activité ?",
    answer:
      "Oui, vous pouvez indiquer un salaire mensuel et le nombre de mois concernés : l’impôt est alors estimé sur l’ensemble des revenus. En revanche, un salaire variable, plusieurs employeurs ou moins de douze mois de salaire suspendent l’estimation Bitouah Leumi, qui exige une coordination mois par mois."
  },
  {
    question: "Je suis olé hadash : mes avantages sont-ils intégrés ?",
    answer:
      "Les points de crédit olé hadash peuvent être estimés à partir de votre date d’alyah, et l’exonération 2026 sur certains revenus professionnels est examinée de façon conditionnelle. Si les conditions ne sont pas clairement remplies, le simulateur signale une vérification au lieu d’appliquer un avantage incertain."
  },
  {
    question: "Pourquoi le revenu disponible n’est-il pas simplement le bénéfice moins l’impôt ?",
    answer:
      "Parce qu’un indépendant paie aussi ses cotisations Bitouah Leumi (assurance nationale et santé) et doit déposer sa Pensia Hova, sa pension obligatoire. Le simulateur retranche ces trois postes du bénéfice pour donner une image plus réaliste de ce qui reste."
  },
  {
    question: "Ce simulateur remplace-t-il un conseiller fiscal ?",
    answer:
      "Non. Il donne une estimation indicative à partir des informations saisies et des constantes 2026. Il ne vérifie ni votre éligibilité complète à Esek Zair, ni vos déductions personnelles, ni votre situation familiale particulière. Pour un dossier réel, une analyse personnalisée reste nécessaire."
  }
];

function getSimulatorFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: simulatorFaq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer
      }
    }))
  };
}

function SimulatorSeoContent() {
  return (
    <section className="bg-white px-5 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
        <div className="grid gap-5">
          <article className="rounded-md border border-line bg-white p-6 shadow-soft">
            <p className="text-base leading-8 text-slate-600">
              Combien reste-t-il réellement à un indépendant en Israël après l’impôt, les cotisations sociales et la
              retraite obligatoire ? Ce simulateur fiscal 2026 rassemble les trois postes que les indépendants paient
              séparément — Mass Hachnassa, Bitouah Leumi et Pensia Hova — pour estimer le revenu professionnel
              disponible, en régime classique comme en Esek Zair (עסק זעיר).
            </p>
          </article>

          <article className="rounded-md border border-line bg-white p-6 shadow-soft">
            <h2 className="text-2xl font-semibold text-ink">Comment le simulateur calcule-t-il ?</h2>
            <div className="mt-5 grid gap-4">
              <div>
                <h3 className="text-lg font-semibold text-ink">1. Le revenu de l’activité</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  En régime classique, le point de départ est votre bénéfice annuel, c’est-à-dire le chiffre d’affaires
                  moins les dépenses de l’activité. En Esek Zair, le simulateur applique le forfait de 30 % de
                  dépenses : le revenu retenu est 70 % du chiffre d’affaires, dans la limite du plafond 2026 de
                  122 833 ₪. Un salaire éventuel en parallèle s’ajoute au revenu de l’activité.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-ink">2. Le Bitouah Leumi (ביטוח לאומי)</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Les cotisations d’assurance nationale et de santé sont estimées selon votre bénéfice, vos heures
                  hebdomadaires d’activité et un salaire éventuel, avec les taux réduits puis normaux de 2026. En
                  régime classique, la part déductible des cotisations (52 % de la part assurance nationale) est
                  ensuite retranchée du revenu imposable, comme le prévoit le calcul réel.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-ink">3. Le Mass Hachnassa (מס הכנסה)</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  L’impôt sur le revenu est calculé selon les tranches 2026 du revenu du travail, puis réduit par vos
                  Nekoudot Zikouy : points de base du résident (2,25 ou 2,75), points enfants selon le profil parent
                  standard et, le cas échéant, points olé hadash selon la date d’alyah. Un point vaut 242 ₪ par mois
                  en 2026, soit 2 904 ₪ par an.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-ink">4. La Pensia Hova et le revenu disponible</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  En régime classique, l’obligation de pension est estimée selon le bénéfice, l’âge, la date de
                  première immatriculation et les versements déjà effectués, y compris via un salaire. Le revenu
                  disponible affiché est le bénéfice moins l’impôt estimé, moins les cotisations Bitouah Leumi, moins
                  le reste de pension à déposer.
                </p>
              </div>
            </div>
          </article>

          <article className="rounded-md border border-line bg-white p-6 shadow-soft">
            <h2 className="text-2xl font-semibold text-ink">Exemple : 120 000 ₪ de bénéfice annuel</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Prenons un indépendant résident israélien toute l’année, en régime classique, sans enfant, sans salaire
              en parallèle, avec 120 000 ₪ de bénéfice annuel et aucun versement pension encore effectué. Le
              simulateur estime environ 11 406 ₪ de cotisations Bitouah Leumi sur l’année (environ 951 ₪ par mois),
              un revenu imposable d’environ 116 262 ₪ après la déduction des cotisations, un impôt d’environ
              12 912 ₪ avant crédits, réduit à environ 6 378 ₪ après les 2,25 points de base (6 534 ₪), et une
              Pensia Hova d’environ 8 368 ₪ à déposer. Il resterait donc environ 93 848 ₪ de revenu disponible sur
              l’année. Ces chiffres sont ceux de l’outil pour cette situation précise ; les vôtres dépendent de vos
              paramètres.
            </p>
          </article>

          <article className="rounded-md border border-line bg-white p-6 shadow-soft">
            <h2 className="text-2xl font-semibold text-ink">Ce que ce simulateur ne prend pas en compte</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Il ne détermine pas votre statut TVA (Esek Patur ou Esek Mourche), ne vérifie pas votre éligibilité
              complète à Esek Zair, et n’intègre ni l’impôt additionnel au-delà du seuil 2026 du Mass Yessef
              (721 560 ₪), ni l’optimisation des déductions sur les versements pension, ni les situations familiales
              particulières (parent isolé, garde partagée), ni une résidence fiscale sur une partie de l’année
              seulement. Quand un cas sort de son cadre, il le signale et suspend le poste concerné plutôt que
              d’afficher un chiffre incertain. Le résultat reste une estimation indicative, pas un avis fiscal ni un
              montant garanti.
            </p>
          </article>

          <article className="rounded-md border border-line bg-white p-6 shadow-soft">
            <h2 className="text-2xl font-semibold text-ink">Sources et paramètres 2026</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Les constantes utilisées sont celles de l’année fiscale 2026 : tranches d’impôt du revenu du travail,
              valeur du point de crédit (242 ₪ par mois), taux et seuils Bitouah Leumi, plafond Esek Zair de
              122 833 ₪. Elles sont alignées sur les publications de la רשות המסים (Autorité fiscale) et du
              Bitouah Leumi, et doivent être revérifiées chaque année.
            </p>
          </article>

          <article className="rounded-md border border-line bg-white p-6 shadow-soft">
            <h2 className="text-2xl font-semibold text-ink">Questions fréquentes</h2>
            <div className="mt-5 grid gap-3">
              {simulatorFaq.map((item) => (
                <details key={item.question} className="group rounded-md border border-line bg-paper p-4">
                  <summary className="cursor-pointer text-sm font-semibold leading-6 text-ink">{item.question}</summary>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{item.answer}</p>
                </details>
              ))}
            </div>
          </article>
        </div>

        <aside className="rounded-md border border-sky/25 bg-mint p-5 shadow-glow lg:sticky lg:top-28">
          <h2 className="text-xl font-semibold text-ink">Votre simulation mérite une vérification ?</h2>
          <p className="mt-3 text-sm leading-7 text-slate-700">
            Régime, acomptes, cotisations, pension : Eliezer peut vérifier votre situation réelle et les choix qui
            changent le résultat.
          </p>
          <a
            href={buildWhatsAppUrl(
              "Bonjour Eliezer, je viens d’utiliser le simulateur fiscal indépendant 2026 et je souhaite faire vérifier ma situation."
            )}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full blue-gradient px-5 text-sm font-semibold text-white shadow-glow"
          >
            Faire vérifier ma simulation
          </a>
        </aside>
      </div>
    </section>
  );
}

export function generateStaticParams() {
  return frenchCalculatorSlugs.map((calculatorSlug) => ({ locale: "fr", calculatorSlug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, calculatorSlug } = await params;
  if (locale !== "fr" || !frenchCalculatorSlugs.includes(calculatorSlug as FrenchCalculatorSlug)) {
    return {};
  }

  const slug = calculatorSlug as FrenchCalculatorSlug;
  const meta = metaBySlug[slug];

  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    alternates: {
      canonical: `${siteUrl}/fr/calculateurs/${slug}`
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      images: [{ url: `${siteUrl}/logo.png`, width: 200, height: 200, alt: "Eliezer Torjmane" }],
      url: `${siteUrl}/fr/calculateurs/${slug}`,
      siteName: "Eliezer Torjmane",
      locale: "fr_FR",
      type: "website"
    }
  };
}

export default async function FrenchCalculatorPage({ params }: PageProps) {
  const { locale, calculatorSlug } = await params;
  if (locale !== "fr" || !frenchCalculatorSlugs.includes(calculatorSlug as FrenchCalculatorSlug)) {
    notFound();
  }

  const slug = calculatorSlug as FrenchCalculatorSlug;
  const calculator = frenchCalculators.find((item) => item.slug === slug);
  const relatedContent = relatedContentByCalculator[slug] ?? [];
  const rentalIncomeFaqJsonLd = slug === "impot-revenus-locatifs-israel" ? getRentalIncomeFaqJsonLd() : null;
  const childCreditFaqJsonLd = slug === "nekoudot-zikouy-enfants" ? getChildCreditFaqJsonLd() : null;
  const bituahFaqJsonLd = slug === "bituah-leumi-independant" ? {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: bituahLeumiFaq.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } }))
  } : null;
  const pensionFaqJsonLd = slug === "pensia-hova-independant" ? {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: pensiaHovaFaq.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } }))
  } : null;

  return (
    <>
      {rentalIncomeFaqJsonLd ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(rentalIncomeFaqJsonLd) }} />
      ) : null}
      {childCreditFaqJsonLd ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(childCreditFaqJsonLd) }} />
      ) : null}
      <FrenchCalculator slug={slug} />
      {pensionFaqJsonLd ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pensionFaqJsonLd).replace(/</g, "\\u003c") }} /> : null}
      {slug === "pensia-hova-independant" ? <section className="bg-white px-5 py-10 sm:px-6 lg:px-8"><div className="mx-auto max-w-6xl"><h2 className="text-2xl font-semibold text-ink">Pensia Hova : questions pratiques</h2><div className="mt-6 divide-y divide-line">{pensiaHovaFaq.map((item) => <details key={item.question} className="py-4"><summary className="cursor-pointer font-semibold leading-7 text-ink">{item.question}</summary><p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">{item.answer}</p></details>)}</div></div></section> : null}
      {bituahFaqJsonLd ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bituahFaqJsonLd).replace(/</g, "\\u003c") }} /> : null}
      {slug === "bituah-leumi-independant" ? <BituahLeumiSeoContent /> : null}
      {slug === "simulateur-fiscal-independant-israel" ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getSimulatorFaqJsonLd()).replace(/</g, "\\u003c") }} /> : null}
      {slug === "simulateur-fiscal-independant-israel" ? <SimulatorSeoContent /> : null}
      {slug === "impot-revenus-locatifs-israel" ? <RentalIncomeSeoContent /> : null}
      {slug === "nekoudot-zikouy-enfants" ? <ChildCreditSeoContent /> : null}
      {relatedContent.length > 0 ? (
        <section className="px-5 pb-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl rounded-md border border-sky/25 bg-white p-5 shadow-glow">
            <h2 className="text-xl font-semibold text-ink">À lire aussi</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {relatedContent.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-md border border-line bg-paper p-4 transition hover:border-sky hover:bg-mint"
                >
                  <span className="text-sm font-semibold text-teal">{link.label}</span>
                  <span className="mt-2 block text-sm leading-6 text-slate-600">{link.text}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
      <section className="px-5 pb-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl rounded-md border border-line bg-white p-5 text-sm leading-7 text-slate-600 shadow-soft">
          <strong className="text-ink">Ce calculateur fait :</strong> une estimation indicative {slug === "exoneration-ole-hadash-2026" ? "pour l’année choisie de 2026 à 2030, sous les conditions du régime." : slug === "nekoudot-zikouy-enfants" ? "pour l’année fiscale choisie (2024, 2025 ou 2026)." : "selon les constantes 2026."}
          <br />
          <strong className="text-ink">Ce calculateur ne fait pas :</strong> une décision fiscale définitive, une garantie de résultat ou une analyse complète de votre dossier.
          {calculator ? <span className="sr-only">{calculator.title}</span> : null}
        </div>
      </section>
      <PageCTA locale="fr" />
    </>
  );
}
