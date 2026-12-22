export type ResourceFaq = {
  question: string;
  answer: string;
};

export type ResourceSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type FrenchResourcePage = {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  lead: string;
  sections: ResourceSection[];
  faq: ResourceFaq[];
};

export const frenchVideoResources = [
  {
    url: "https://www.instagram.com/qualita_officiel/reel/DF9noEbCGIK/",
    title: "Intervention avec Qualita : fiscalité et démarches en Israël",
    description: "Une intervention autour des questions fiscales que rencontrent les francophones en Israël."
  },
  {
    url: "https://www.instagram.com/eliezer.tax.advisor/reel/DR-RXJwjSKR/",
    title: "Conseil fiscal en Israël : point pratique",
    description: "Une vidéo courte pour mieux comprendre une situation fiscale courante en Israël."
  },
  {
    url: "https://www.instagram.com/eliezer.tax.advisor/reel/DS7aCpzDSyY/",
    title: "Démarches fiscales en Israël : repères utiles",
    description: "Un contenu pratique pour les entrepreneurs, salariés ou francophones ayant des questions fiscales en Israël."
  }
] as const;

export const frenchResourcePages: FrenchResourcePage[] = [
  {
    slug: "creation-esek-israel",
    title: "Ouverture d’un עסק en Israël",
    seoTitle: "Ouverture d’un עסק en Israël | Accompagnement fiscal francophone",
    metaDescription:
      "Accompagnement pour l’ouverture d’un עסק en Israël : compréhension du statut, documents à préparer, démarches administratives et suivi pour entrepreneurs francophones.",
    lead:
      "Ouvrir une activité / עסק en Israël signifie organiser le cadre administratif de votre activité indépendante. L’objectif est de clarifier les options, préparer les documents utiles et avancer avec méthode.",
    sections: [
      {
        title: "Qu’est-ce qu’une ouverture d’activité / עסק en Israël ?",
        paragraphs: [
          "L’ouverture d’un עסק correspond à la mise en place d’un dossier d’activité pour exercer comme indépendant ou développer une activité professionnelle en Israël.",
          "Pour un francophone, la difficulté vient souvent du vocabulaire, des formulaires, des organismes à comprendre et de la chronologie des démarches."
        ]
      },
      {
        title: "Les principaux statuts à connaître",
        bullets: [
          "עוסק פטור : cadre généralement utilisé pour certaines petites activités, avec des plafonds à vérifier selon l’année fiscale en vigueur.",
          "עוסק מורשה : cadre adapté à d’autres activités indépendantes, avec des obligations différentes, notamment autour de la TVA.",
          "חברה בע״מ : société à responsabilité limitée, à envisager dans des situations plus structurées avec analyse individuelle."
        ]
      },
      {
        title: "Quel statut semble adapté à votre situation ?",
        paragraphs: [
          "Le choix dépend de l’activité, du volume prévu, du type de clients, de votre situation personnelle et des obligations qui peuvent s’appliquer.",
          "L’accompagnement permet de poser les bonnes questions avant d’agir, sans donner de conclusion automatique."
        ]
      },
      {
        title: "Documents généralement utiles",
        bullets: [
          "Pièce d’identité et coordonnées complètes.",
          "Description précise de l’activité prévue.",
          "Informations sur les revenus attendus, à vérifier selon l’année fiscale en vigueur.",
          "Documents déjà reçus des administrations israéliennes.",
          "Coordonnées bancaires ou éléments administratifs si nécessaires."
        ]
      },
      {
        title: "Les étapes de l’accompagnement",
        bullets: [
          "Comprendre votre situation personnelle et professionnelle.",
          "Identifier les options et les points à clarifier.",
          "Préparer les documents utiles avant la démarche.",
          "Organiser le suivi administratif après l’ouverture."
        ]
      },
      {
        title: "Erreurs fréquentes à éviter",
        bullets: [
          "Ouvrir trop vite sans comprendre les obligations qui suivent.",
          "Confondre les statuts ou les organismes administratifs.",
          "Ne pas conserver les documents reçus.",
          "Attendre une urgence pour organiser le dossier."
        ]
      }
    ],
    faq: [
      {
        question: "Puis-je ouvrir une activité / עסק tout en étant salarié ?",
        answer:
          "C’est parfois possible, selon votre contrat, vos revenus et votre situation personnelle. Il faut vérifier les obligations applicables avant d’avancer."
      },
      {
        question: "Faut-il choisir entre עוסק פטור et עוסק מורשה dès le départ ?",
        answer:
          "Le cadre dépend de l’activité et de la situation. Les plafonds et règles doivent être vérifiés selon l’année fiscale en vigueur."
      },
      {
        question: "L’accompagnement remplace-t-il un comptable ?",
        answer:
          "Non. Il s’agit d’orientation, de préparation et de suivi administratif. Chaque situation doit être analysée individuellement."
      }
    ]
  },
  {
    slug: "hahzar-mas-remboursement-impot-israel",
    title: "Remboursement d’impôt / Ehzer Mass (החזר מס) en Israël",
    seoTitle: "Ehzer Mass / החזר מס en Israël | Remboursement d’impôt pour salariés",
    metaDescription:
      "Vous pensez avoir droit à un remboursement d’impôt / Ehzer Mass en Israël ? Faites vérifier votre situation : changement d’employeur, année partielle, plusieurs revenus, olé hadash, crédits non utilisés.",
    lead:
      "Salarié en Israël, vous payez de l’impôt sur votre salaire ? Vous avez peut-être droit à un ehzer mass (החזר מס), un remboursement d’impôt. Vérification gratuite, en français et sans engagement, sans promesse automatique de résultat.",
    sections: [
      {
        title: "Que signifie Ehzer Mass (החזר מס) ?",
        paragraphs: [
          "Le Ehzer Mass (החזר מס) correspond à une demande de remboursement d’impôt lorsque trop d’impôt a été prélevé ou lorsque certains droits/crédits n’ont pas été correctement pris en compte.",
          "Cela ne signifie pas qu’un remboursement est garanti : chaque cas dépend des revenus, documents, crédits, années concernées et changements personnels."
        ]
      },
      {
        title: "Des remboursements réels en 2026",
        paragraphs: [
          "En 2026, plus de 350 000 ₪ de ehzer mass ont été remboursés à mes clients, pour 38 remboursements. Un remboursement sur deux dépassait 5 613 ₪.",
          "Ce sont des résultats passés, donnés à titre d’exemple : ils ne garantissent ni un remboursement, ni un montant pour votre situation. Chaque dossier dépend de l’impôt prélevé, des points de crédit et des documents, année par année."
        ]
      },
      {
        title: "Dans quelles situations vérifier ?",
        paragraphs: [
          "Par exemple, si sur les dernières années vous avez connu l’une des situations ci-dessous. La condition de base : avoir eu de l’impôt prélevé sur votre salaire en Israël. Sans impôt prélevé, il n’y a en principe rien à récupérer, et je vous le dirai franchement avant tout dossier."
        ],
        bullets: [
          "Deux employeurs la même année, ou un changement d’employeur.",
          "Une année travaillée partiellement : arrivée ou départ en cours d’année, période sans emploi.",
          "Un congé maternité ou un congé sans solde.",
          "Une alyah récente, avec des points de crédit d’olé (נקודות זיכוי) peut-être non appliqués par votre employeur.",
          "Un changement de situation familiale ou de lieu de résidence.",
          "Des revenus complémentaires à côté du salaire.",
          "…et bien d’autres situations : la liste n’est pas exhaustive, c’est l’ensemble de vos documents, année par année, qui permet de trancher."
        ]
      },
      {
        title: "Documents à préparer",
        bullets: [
          "Teoudat zehout.",
          "Formulaires 106.",
          "Fiches de paie.",
          "Informations sur les employeurs.",
          "Documents liés aux crédits ou situations personnelles.",
          "Coordonnées bancaires si nécessaire.",
          "Tout formulaire fiscal déjà transmis."
        ]
      },
      {
        title: "Comment ça se passe ?",
        bullets: [
          "1. Vous m’écrivez sur WhatsApp : deux questions rapides pour vérifier si ça vaut le coup.",
          "2. Vous m’envoyez vos tofes 106, un par employeur et par année concernée. Si vous ne les avez plus, je vous explique comment les récupérer.",
          "3. Je vérifie gratuitement, année par année, et je vous dis s’il y a un remboursement à demander, et pour quelles années.",
          "4. Si ça vaut le coup, je prépare et je dépose la demande pour vous, et je suis le dossier jusqu’au remboursement.",
          "Aucun montant ne peut être promis avant l’examen de vos documents : tout dépend de l’impôt prélevé, de vos points de crédit et de votre situation chaque année."
        ]
      },
      {
        title: "Combien ça coûte ?",
        paragraphs: [
          "Tu gagnes, je gagne. Tu ne gagnes pas, tu ne paies pas.",
          "La vérification est gratuite et sans engagement. Si vous êtes remboursé, les honoraires sont de 15 % + TVA du montant remboursé. Exemple concret : 5 000 ₪ remboursés = 885 ₪ d’honoraires TTC (15 % + TVA), il vous reste 4 115 ₪.",
          "Aucun frais d’ouverture, aucun minimum. Et si aucun remboursement n’est obtenu, vous ne payez rien."
        ]
      },
      {
        title: "« Je peux le faire moi-même gratuitement, non ? »",
        paragraphs: [
          "Oui, et c’est important de le savoir : la demande de ehzer mass peut être déposée gratuitement en ligne sur le site officiel gov.il, avec le formulaire 135. Pour une situation simple, une seule année et un seul employeur, c’est tout à fait faisable soi-même.",
          "Là où un conseiller fiscal fait la différence : plusieurs années et plusieurs employeurs se vérifient séparément, avec leurs propres points de crédit — une erreur ou un oubli sur une année, c’est un remboursement perdu ou retardé. Les points de crédit non appliqués (olé hadash, enfants, diplômes, résidence en zone prioritaire) ne se voient pas toujours au premier coup d’œil. Les situations particulières — travail en partie à l’étranger, revenus de France, année d’alyah, changement de statut — sont souvent les dossiers où les montants sont les plus importants, et les plus faciles à rater seul. Et si l’administration demande des justificatifs complémentaires, je réponds et je complète le dossier.",
          "Vous préférez le faire vous-même ? Faites-le, en toute connaissance de cause. Vous préférez ne pas toucher à l’administratif en hébreu et savoir que chaque année a été vérifiée ? C’est exactement mon travail, et la vérification de départ ne vous coûte rien."
        ]
      },
      {
        title: "Point important",
        paragraphs: [
          "Aucun remboursement ne peut être garanti avant analyse. L’objectif est de vérifier sérieusement la situation, d’identifier les documents utiles et de comprendre si une demande de remboursement d’impôt / Ehzer Mass (החזר מס) est pertinente."
        ]
      }
    ],
    faq: [
      {
        question: "Comment savoir si j’ai droit à un Ehzer Mass ?",
        answer: "Il faut vérifier les revenus, années concernées, formulaires 106, changements d’employeur et crédits éventuels. Le pré-diagnostic peut donner une première indication."
      },
      {
        question: "Combien d’années peut-on vérifier ?",
        answer:
          "Plusieurs années en arrière peuvent être vérifiées, dans la limite des délais légaux. Dites-moi les années où vous étiez salarié en Israël et où vous avez payé de l’impôt, et je vous dirai lesquelles valent le coup."
      },
      {
        question: "Combien coûte la vérification ?",
        answer:
          "La vérification est gratuite et sans engagement. Si vous êtes remboursé, les honoraires sont de 15 % + TVA du montant remboursé : par exemple, 5 000 ₪ remboursés = 885 ₪ d’honoraires TTC, il vous reste 4 115 ₪. Aucun frais d’ouverture, aucun minimum, et si aucun remboursement n’est obtenu, vous ne payez rien."
      },
      {
        question: "Je n’ai pas mes tofes 106, c’est bloquant ?",
        answer:
          "Non, c’est fréquent. Le tofes 106 est le récapitulatif annuel que votre employeur doit vous remettre ; il peut être redemandé, même pour d’anciennes années, ou retrouvé dans votre espace personnel sur le site de mas hachnassa. Si vous bloquez, je vous explique la marche à suivre."
      },
      {
        question: "Combien vais-je récupérer ?",
        answer:
          "Impossible à dire sérieusement avant d’avoir vu vos tofes 106. Ce que je peux vous promettre : si le dossier ne vaut pas le coup, je vous le dirai avant que vous payiez quoi que ce soit."
      },
      {
        question: "Mes documents sont-ils en sécurité ?",
        answer:
          "Vos documents servent uniquement à vérifier et, le cas échéant, à déposer votre demande. Ils ne sont transmis qu’à l’administration fiscale, dans le cadre du dépôt de votre demande, et ne sont jamais utilisés à d’autres fins."
      },
      {
        question: "Quels documents préparer ?",
        answer: "Préparez Teoudat zehout, formulaires 106, fiches de paie, informations employeurs et tout document lié aux crédits ou situations personnelles."
      },
      {
        question: "Est-ce uniquement pour les salariés ?",
        answer: "Le Ehzer Mass concerne souvent les salariés, mais certaines situations mixtes ou particulières peuvent aussi justifier une vérification."
      },
      {
        question: "Est-ce que le remboursement est garanti ?",
        answer: "Non. Aucun remboursement ne peut être garanti avant analyse. L’objectif est de vérifier sérieusement la situation."
      },
      {
        question: "Peut-on faire la démarche à distance ?",
        answer: "Oui. Les premiers échanges et l’organisation des documents peuvent généralement se faire par WhatsApp, téléphone ou email."
      },
      {
        question: "Que se passe-t-il si je ne parle pas bien hébreu ?",
        answer: "L’accompagnement permet de clarifier les documents et étapes en français, tout en tenant compte des documents officiels en hébreu."
      }
    ]
  },
  {
    slug: "declarations-fiscales-israel",
    title: "Déclarations fiscales en Israël",
    seoTitle: "Déclarations fiscales en Israël | Accompagnement pour francophones",
    metaDescription:
      "Accompagnement dans l’organisation, la préparation et le suivi de vos déclarations fiscales en Israël.",
    lead:
      "Les déclarations fiscales peuvent devenir complexes lorsqu’on découvre les termes, les délais et les administrations israéliennes. Un accompagnement clair permet d’organiser les informations avant d’avancer.",
    sections: [
      {
        title: "Pourquoi les déclarations fiscales peuvent être complexes pour les francophones",
        paragraphs: [
          "La complexité vient souvent de la langue, des documents à rassembler, des différences avec le système français et du manque de visibilité sur les étapes.",
          "L’objectif est de transformer une démarche confuse en liste d’actions compréhensible."
        ]
      },
      {
        title: "Mass Hachnassa et Bitouah Leumi, expliqués simplement",
        paragraphs: [
          "Mass Hachnassa concerne l’impôt sur le revenu. Bitouah Leumi concerne la sécurité sociale israélienne. Selon votre situation, les deux peuvent apparaître dans vos démarches.",
          "L’accompagnement aide à distinguer les documents et demandes liés à chaque organisme."
        ]
      },
      {
        title: "Salariés, indépendants, entrepreneurs : quelles différences ?",
        bullets: [
          "Un salarié reçoit généralement des documents de son employeur.",
          "Un indépendant doit suivre son activité, ses revenus et ses documents administratifs.",
          "Un entrepreneur peut avoir des besoins plus réguliers de suivi et d’organisation."
        ]
      },
      {
        title: "Documents et échéances",
        bullets: [
          "Documents de revenus.",
          "Fiches annuelles ou documents d’activité.",
          "Correspondances administratives.",
          "Justificatifs utiles selon la situation.",
          "Échéances à confirmer selon le dossier et l’année fiscale en vigueur."
        ]
      },
      {
        title: "Suivi administratif",
        paragraphs: [
          "Le suivi consiste à garder une vision claire des documents transmis, des éléments manquants et des prochaines étapes."
        ]
      },
      {
        title: "Quand demander de l’aide ?",
        paragraphs: [
          "Il est préférable de demander de l’aide dès qu’un document est incompris, qu’une échéance approche ou qu’une situation change."
        ]
      }
    ],
    faq: [
      {
        question: "Dois-je préparer tous mes documents avant le premier contact ?",
        answer: "Non. Le premier échange peut justement servir à identifier les documents utiles et ceux qui manquent."
      },
      {
        question: "Les déclarations concernent-elles seulement les indépendants ?",
        answer: "Non. Certaines situations de salariés peuvent aussi nécessiter une vérification ou un suivi."
      },
      {
        question: "Les délais sont-ils toujours les mêmes ?",
        answer: "Non. Les délais doivent être vérifiés selon le dossier, la démarche et l’année fiscale en vigueur."
      }
    ]
  },
  {
    slug: "fiscalite-salaries-israel",
    title: "Fiscalité des salariés en Israël",
    seoTitle: "Fiscalité des salariés en Israël | Questions fiscales et Ehzer Mass",
    metaDescription:
      "Accompagnement pour salariés en Israël : compréhension des documents, changements d’emploi, demandes de Ehzer Mass (החזר מס) et questions fiscales.",
    lead:
      "Même en étant salarié, certaines situations fiscales méritent d’être vérifiées : changement d’emploi, plusieurs revenus, documents incompris ou demande potentielle de remboursement d’impôt / Ehzer Mass (החזר מס).",
    sections: [
      {
        title: "Questions fréquentes des salariés",
        bullets: [
          "Ai-je des documents annuels à conserver ?",
          "Que faire après un changement d’emploi ?",
          "Comment comprendre une demande administrative ?",
          "Puis-je vérifier une demande de remboursement d’impôt / Ehzer Mass (החזר מס) ?"
        ]
      },
      {
        title: "Fiches de paie, formulaires annuels et changements d’emploi",
        paragraphs: [
          "Les fiches de paie et documents annuels permettent souvent de comprendre la situation fiscale d’un salarié.",
          "Un changement d’employeur ou une interruption d’activité peut justifier une vérification."
        ]
      },
      {
        title: "Plusieurs employeurs ou revenus",
        paragraphs: [
          "Lorsque plusieurs sources de revenus existent, il est important d’organiser les documents avant toute démarche."
        ]
      },
      {
        title: "Quand vérifier sa situation ?",
        bullets: [
          "Après un changement d’emploi.",
          "Après une année partiellement travaillée.",
          "En cas de plusieurs employeurs.",
          "Lorsqu’un document administratif est incompris.",
          "Avant de préparer une demande de remboursement d’impôt / Ehzer Mass (החזר מס)."
        ]
      },
      {
        title: "Documents utiles",
        bullets: [
          "Fiches de salaire.",
          "Documents annuels.",
          "Contrats ou dates de changement d’emploi.",
          "Documents personnels pertinents.",
          "Correspondances reçues."
        ]
      }
    ],
    faq: [
      {
        question: "Un salarié peut-il avoir besoin d’un accompagnement fiscal ?",
        answer: "Oui, surtout en cas de changement d’emploi, documents incompris, plusieurs revenus ou vérification d’un remboursement potentiel."
      },
      {
        question: "Dois-je avoir tous mes documents ?",
        answer: "Non. Vous pouvez commencer par envoyer ce que vous avez afin d’identifier les éléments manquants."
      },
      {
        question: "Est-ce lié uniquement au remboursement d’impôt ?",
        answer: "Non. L’accompagnement peut aussi porter sur la compréhension des documents et le suivi administratif."
      }
    ]
  },
  {
    slug: "olim-hadashim-fiscalite-israel",
    title: "Fiscalité des olim hadashim en Israël",
    seoTitle: "Fiscalité des olim hadashim en Israël | Accompagnement francophone",
    metaDescription:
      "Accompagnement fiscal pour olim hadashim : comprendre les démarches israéliennes, organiser les documents et poser les bonnes questions.",
    lead:
      "Après l’alyah, les démarches fiscales israéliennes peuvent être difficiles à comprendre. Un accompagnement francophone permet de poser les bonnes questions et d’organiser les documents avec méthode.",
    sections: [
      {
        title: "Les premières questions fiscales après l’alyah",
        paragraphs: [
          "Les olim hadashim se posent souvent des questions sur les revenus, les documents israéliens, les démarches administratives et les différences avec leur ancien pays.",
          "Chaque situation doit être analysée individuellement, surtout lorsqu’il existe des revenus ou obligations à l’étranger."
        ]
      },
      {
        title: "Barrière de la langue et documents israéliens",
        paragraphs: [
          "Le vocabulaire administratif en hébreu peut créer beaucoup d’incertitude. L’accompagnement aide à clarifier les termes et à comprendre quelles étapes sont prioritaires."
        ]
      },
      {
        title: "Revenus en Israël et à l’étranger : points à clarifier",
        bullets: [
          "Nature des revenus.",
          "Pays d’origine des revenus.",
          "Documents disponibles.",
          "Changements de résidence ou de situation personnelle.",
          "Points nécessitant une analyse spécialisée selon le dossier."
        ]
      },
      {
        title: "Salarié, indépendant ou entrepreneur",
        paragraphs: [
          "Les démarches ne sont pas les mêmes selon que vous êtes salarié, indépendant ou entrepreneur. Le premier échange permet de comprendre le cadre général."
        ]
      },
      {
        title: "Préparer un premier échange",
        bullets: [
          "Décrire votre situation actuelle en Israël.",
          "Lister vos revenus et documents disponibles.",
          "Noter les questions qui bloquent.",
          "Envoyer les documents reçus des administrations lorsque c’est pertinent."
        ]
      }
    ],
    faq: [
      {
        question: "L’accompagnement est-il adapté aux nouveaux olim ?",
        answer: "Oui. Il est pensé pour clarifier les démarches, les documents et les termes administratifs israéliens."
      },
      {
        question: "Peut-on échanger en français ?",
        answer: "Oui. Le français est la langue principale de l’accompagnement pour les francophones, avec prise en compte des documents en hébreu."
      },
      {
        question: "Faut-il traiter les revenus étrangers ?",
        answer: "Cela dépend de la situation. Les revenus en Israël et à l’étranger doivent être clarifiés individuellement."
      }
    ]
  }
];

export const resourceIndexCards = [
  {
    href: "/fr/guides/declaration-fiscale-israel",
    title: "Déclaration fiscale en Israël",
    description: "Identifier les situations qui peuvent nécessiter une déclaration, les revenus à examiner et les documents à préparer."
  },
  {
    href: "/fr/guides/reforme-fiscale-olim-hadashim-2026",
    title: "Réforme fiscale Olim Hadashim 2026",
    description: "Comprendre la nouvelle exonération sur certains revenus professionnels générés en Israël."
  },
  {
    href: "/fr/guides/ouvrir-entreprise-israel",
    title: "Ouvrir une entreprise en Israël",
    description: "Comparer Esek Patur, Esek Mourche, Esek Zair et société avant de facturer."
  },
  {
    href: "/fr/creation-esek-israel",
    title: "Ouverture d’un עסק en Israël",
    description: "Comprendre les statuts, préparer les documents et organiser l’ouverture d’une activité en Israël."
  },
  {
    href: "/fr/hahzar-mas-remboursement-impot-israel",
    title: "Demander un remboursement d’impôt / Ehzer Mass (החזר מס)",
    description: "Vérifier les situations possibles, sans promesse de remboursement, et préparer les documents utiles."
  },
  {
    href: "/fr/declarations-fiscales-israel",
    title: "Préparer une déclaration fiscale",
    description: "Organiser les revenus, documents et échanges administratifs liés aux déclarations fiscales."
  },
  {
    href: "/fr/calculateurs/impot-revenus-locatifs-israel",
    title: "Calculateur revenus locatifs",
    description: "Comparer le Massloul Ptor, le Massloul 10 % et le Massloul Mass Shouli pour des loyers résidentiels."
  },
  {
    href: "/fr/calculateurs/nekoudot-zikouy-enfants",
    title: "Calculateur Nekoudot Zikouy enfants",
    description: "Estimer les points de crédit liés aux enfants pour une situation familiale standard."
  },
  {
    href: "/fr/fiscalite-salaries-israel",
    title: "Comprendre sa situation de salarié",
    description: "Faire le point sur les fiches de paie, changements d’emploi et questions de remboursement d’impôt."
  },
  {
    href: "/fr/olim-hadashim-fiscalite-israel",
    title: "S’installer comme olé hadash",
    description: "Clarifier les premières questions fiscales après l’alyah et préparer un échange structuré."
  }
] as const;

export const resourceSlugs = [
  "ressources",
  "videos",
  ...frenchResourcePages.map((page) => page.slug)
] as const;

export function getFrenchResourcePage(slug: string) {
  return frenchResourcePages.find((page) => page.slug === slug);
}
