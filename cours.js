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
          titre: "Généralités sur la comptabilité",
          lecons: [{
            titre: "Définition de la comptabilité",
            image: "comptabilite-1-1.jpg",
            texte: [
              "La comptabilité enregistre toutes les opérations d'une entreprise : achats, ventes, salaires et dépenses.",
              "Elle permet de savoir si l'entreprise gagne ou perd de l'argent, et de le prouver avec des documents.",
            ],
          }],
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
