// Programme : matière → chapitres → leçons
// Leçon : { titre, image (facultatif), texte: ["paragraphe", ...] }
const CLASSES = ["1ère", "2ème", "3ème", "4ème"];
const OPTIONS = ["Commercial et gestion", "Construction cycle long", "Électricité générale", "Scientifique"];

const matieres = (noms) => noms.map((nom) => ({ nom, chapitres: [] }));

// À vérifier avec le programme de l'école
const GENERAUX = matieres([
  "Français", "Anglais", "Mathématiques", "Histoire", "Géographie",
  "Éducation civique et morale", "Religion", "Éducation à la vie", "Éducation physique",
]);

const SCIENCES = ["Mathématiques", "Physique", "Chimie", "SVT", "TIC"];

const PROGRAMME = {
  "Commercial et gestion": {
    "1ère": [
      {
        nom: "Comptabilité générale",
        chapitres: [{
          titre: "L'entreprise et l'introduction à la comptabilité",
          lecons: [
 {
  "titre": "Définition et rôle de l'entreprise",
  "texte": [
   "Une entreprise est une organisation qui réunit des personnes, du matériel et de l'argent pour produire des biens ou rendre des services destinés à la vente. Son but est de dégager un bénéfice.",
   "Elle utilise des ressources (ce qui entre) pour obtenir des produits ou des services (ce qui sort). Exemple : un moulin reçoit du maïs, de l'électricité et du travail, puis vend de la farine.",
   "Rôle économique : elle crée de la richesse et répond aux besoins des consommateurs.",
   "Rôle social : elle donne des emplois, verse des salaires et paie des impôts qui financent les services publics."
  ]
 },
 {
  "titre": "La classification des entreprises",
  "texte": [
   "Selon l'activité : le secteur primaire exploite la nature (agriculture, pêche, mines), le secondaire transforme (usine, menuiserie), le tertiaire vend des services ou des marchandises (transport, banque, commerce).",
   "Selon la taille, mesurée surtout par le nombre de travailleurs et le chiffre d'affaires : micro-entreprise, petite et moyenne entreprise (PME), grande entreprise.",
   "Selon la forme juridique : dans l'entreprise individuelle, le propriétaire répond des dettes sur tous ses biens. La société est une personne morale avec son propre patrimoine ; dans une SARL, les associés ne risquent en principe que leurs apports."
  ]
 },
 {
  "titre": "Les fonctions de l'entreprise",
  "texte": [
   "Fonction de production : fabriquer le bien ou réaliser le service.",
   "Fonction commerciale : acheter ce qu'il faut, puis faire connaître et vendre les produits.",
   "Fonction financière : trouver l'argent nécessaire et veiller à pouvoir payer les dépenses.",
   "Fonction administrative (direction) : prévoir, organiser, commander, coordonner et contrôler.",
   "Ces fonctions dépendent les unes des autres : bien produire ne suffit pas si l'on vend mal ou si la caisse est mal tenue."
  ]
 },
 {
  "titre": "La comptabilité générale : définition et objet",
  "texte": [
   "La comptabilité générale est une technique qui enregistre, classe et résume en argent les opérations d'une entreprise, à partir de pièces justificatives.",
   "Son objet est de donner une image fidèle de ce que l'entreprise possède, de ce qu'elle doit et de son résultat.",
   "Le bilan montre le patrimoine à une date précise. Le compte de résultat compare les produits et les charges d'une période : il y a bénéfice si les produits sont les plus élevés, perte dans le cas contraire.",
   "Elle sert au dirigeant pour décider, aux banques pour prêter, à l'État pour calculer l'impôt, et comme preuve en justice."
  ]
 },
 {
  "titre": "Le système comptable OHADA",
  "texte": [
   "L'OHADA est l'Organisation pour l'Harmonisation en Afrique du Droit des Affaires. Créée en 1993, elle donne à ses 17 États membres des règles communes. La RDC en fait partie depuis 2012.",
   "Son système comptable, le SYSCOHADA révisé, s'applique depuis le 1er janvier 2018. En RDC, il remplace l'ancien Plan Comptable Général Congolais (PCGC), que certains manuels citent encore.",
   "Il permet de présenter les comptes de la même façon, de les comparer et de protéger les partenaires de l'entreprise."
  ]
 },
 {
  "titre": "Exercices d'application",
  "texte": [
   "1. Une coiffeuse travaille seule dans son salon à Lubumbashi. Classe son entreprise selon l'activité, la taille et la forme juridique.",
   "2. Un boulanger achète de la farine, cuit du pain, le vend, puis demande un crédit pour un four. Nomme la fonction de chaque action.",
   "Corrigé 1 : secteur tertiaire, micro-entreprise, entreprise individuelle.",
   "Corrigé 2 : commerciale (achat), production, commerciale (vente), financière."
  ]
 }
],
        }],
      },
      ...matieres(["Documentation commerciale", "Droit civil", "Fiscalité", "Mathématiques financières",
        "Correspondance commerciale française", "Correspondance commerciale anglaise", "Informatique"]),
    ],
    "2ème": matieres(["Comptabilité générale", "Documentation commerciale", "Droit civil", "Fiscalité",
      "Mathématiques financières", "Correspondance commerciale", "Informatique"]),
    "3ème": matieres(["Entrepreneuriat", "Droit des affaires", "Opérations de banque et de crédit",
      "Économie politique", "Comptabilité générale", "Fiscalité", "Mathématiques financières",
      "Correspondance commerciale"]),
    "4ème": matieres(["Comptabilité analytique", "Organisation des entreprises", "Finances publiques",
      "Économie et développement", "Droit du travail", "Déontologie professionnelle",
      "Comptabilité générale", "Fiscalité", "Informatique", "Correspondance commerciale"]),
  },

  "Électricité générale": {
    "1ère": [
      {
        nom: "Électricité générale",
        chapitres: [{
          titre: "Le courant continu",
          lecons: [{
            titre: "Le courant électrique",
            image: "elec-1-1.jpg",
            texte: [
              "Le courant électrique est un déplacement de charges électriques dans un conducteur, comme les électrons dans un fil de cuivre.",
              "Son intensité se mesure en ampères (A).",
            ],
          }],
        }],
      },
      ...matieres(["Technologie électrique", "Schémas électriques", "Atelier électrique",
        "Mécanique générale", "Atelier mécanique et technologie", "Dessin industriel"]),
    ],
    "2ème": matieres(["Électricité générale", "Technologie électrique", "Schémas électriques",
      "Installations et montage-maintenance (IMM)", "Laboratoire électrique", "Atelier électrique",
      "Mécanismes", "Dessin industriel"]),
    "3ème": matieres(["Électricité générale", "Machines électriques", "Électronique générale",
      "Technologie électrique", "Installations-maintenance (IMM)", "Dessin électrique",
      "Résistance des matériaux (RDM)", "Laboratoire et atelier électrique"]),
    "4ème": matieres(["Machines électriques", "Applications de l'électricité", "Automatisme",
      "Électronique industrielle", "Mécanique appliquée", "Dessin électrique (projet)",
      "Laboratoire et atelier électrique"]),
  },

  "Scientifique": {
    "1ère": matieres(SCIENCES), "2ème": matieres(SCIENCES),
    "3ème": matieres(SCIENCES), "4ème": matieres(SCIENCES),
  },

  "Construction cycle long": {
    "1ère": matieres(["Connaissance des matériaux", "Technologie de métier", "Mécanique générale",
      "Dessin technique", "Travaux pratiques"]),
    "2ème": matieres(["Résistance des matériaux (RDM)", "Graphostatique", "Mécanique appliquée",
      "Technologie de métier", "Voies de communication", "Topographie", "Dessin de construction",
      "Travaux pratiques"]),
    "3ème": matieres(["Béton armé", "Procédés généraux de construction", "Technologie des ponts et passerelles",
      "Voies de communication", "Assainissement", "Résistance des matériaux (RDM)", "Graphostatique",
      "Outillage de chantier et électricité", "Topographie", "Dessin de génie civil", "Travaux pratiques"]),
    "4ème": matieres(["Béton armé", "Devis et métré", "Organisation et gestion de chantier",
      "Législation de la construction", "Procédés de construction", "Voies de communication",
      "Résistance des matériaux (RDM)", "Électricité", "Dessin de génie civil (projet)", "Travaux pratiques"]),
  },
};

// Dictionnaire par option : ["mot", "définition"]
const DICTIONNAIRE = {
  "Commercial et gestion": [
    ["Actif", "Ensemble des biens et des droits d'une entreprise."],
    ["Amortissement", "Constatation de la perte de valeur d'un bien au fil du temps."],
    ["Bilan", "Document présentant l'actif et le passif à une date donnée."],
    ["Créance", "Somme qu'une entreprise doit recevoir d'un tiers."],
    ["Dette", "Somme qu'une entreprise doit payer à un tiers."],
    ["Facture", "Document détaillant une vente et son prix."],
    ["Impôt", "Prélèvement obligatoire qui finance les dépenses publiques."],
    ["OHADA", "Organisation pour l'harmonisation en Afrique du droit des affaires."],
    ["Passif", "Ensemble des ressources : capitaux propres et dettes."],
  ],
  "Électricité générale": [
    ["Ampère (A)", "Unité d'intensité du courant électrique."],
    ["Disjoncteur", "Appareil qui coupe le courant en cas de surcharge ou de court-circuit."],
    ["Ohm (Ω)", "Unité de résistance électrique."],
    ["Résistance", "Opposition au passage du courant."],
    ["Tension", "Différence de potentiel entre deux points, mesurée en volts."],
    ["Transformateur", "Appareil qui modifie une tension alternative."],
    ["Volt (V)", "Unité de tension électrique."],
  ],
  "Construction cycle long": [
    ["Béton armé", "Béton renforcé par des barres d'acier."],
    ["Coffrage", "Moule qui maintient le béton pendant sa prise."],
    ["Fondation", "Partie d'un ouvrage qui transmet les charges au sol."],
    ["Métré", "Calcul des quantités de travaux et de matériaux."],
    ["Mortier", "Mélange de sable, d'un liant et d'eau."],
    ["Semelle", "Élément de fondation qui répartit la charge sur le sol."],
  ],
  "Scientifique": [
    ["Acide", "Espèce chimique capable de céder un proton H⁺."],
    ["Atome", "Plus petite partie d'un élément chimique."],
    ["Cellule", "Unité de base des êtres vivants."],
    ["Force", "Action capable de déformer un corps ou de modifier son mouvement."],
    ["Photosynthèse", "Fabrication de matière organique par les plantes grâce à la lumière."],
  ],
};
