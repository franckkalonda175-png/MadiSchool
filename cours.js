// ===== Programme de Madi School =====
// Structure : matière → chapitres → leçons.
// Pour ajouter une leçon, copie un bloc { titre, image, texte } dans la liste "lecons" d'un chapitre.
// Les images de leçons se mettent à la racine du dépôt MadiSchool, avec le nom indiqué.
// Les images de livres se nomment automatiquement : livre-<nom-du-cours>.jpg (voir index.html).

const CLASSES = ["1ère", "2ème", "3ème", "4ème"];

const OPTIONS = [
  "Commercial et gestion",
  "Construction cycle long",
  "Électricité générale",
  "Scientifique",
];

// Dictionnaire scolaire : ajoute un mot en copiant un bloc { mot, definition }
const DICTIONNAIRE = [
  { mot: "Actif", definition: "Ensemble des biens et des droits qu'une entreprise possède." },
  { mot: "Amortissement", definition: "Diminution régulière de la valeur d'un bien au fil du temps." },
  { mot: "Ampère (A)", definition: "Unité de l'intensité du courant électrique." },
  { mot: "Bilan", definition: "Document qui présente, à une date donnée, l'actif et le passif d'une entreprise." },
  { mot: "Créance", definition: "Somme qu'une personne ou une entreprise doit recevoir d'un tiers." },
  { mot: "Dette", definition: "Somme qu'une personne ou une entreprise doit payer à un tiers." },
  { mot: "Facture", definition: "Document qui indique une vente, les produits ou services vendus et leur prix." },
  { mot: "Ohm (Ω)", definition: "Unité de la résistance électrique." },
  { mot: "Passif", definition: "Ensemble des dettes et des capitaux propres d'une entreprise (ses ressources)." },
  { mot: "Résistance électrique", definition: "Grandeur qui s'oppose au passage du courant dans un circuit." },
  { mot: "Tension électrique", definition: "Différence de potentiel entre deux points d'un circuit, mesurée en volts." },
  { mot: "Volt (V)", definition: "Unité de la tension électrique." },
];

// Crée une liste de matières sans chapitres pour l'instant
const matieres = (noms) => noms.map((nom) => ({ nom, chapitres: [] }));

const SCIENCES = ["Mathématiques", "Physique", "Chimie", "SVT", "TIC"];

const PROGRAMME = {
  "Commercial et gestion": {
    "1ère": [
      {
        nom: "Comptabilité générale",
        chapitres: [
          {
            titre: "Chapitre 1 : Généralités sur la comptabilité",
            lecons: [
              {
                titre: "Qu'est-ce que la comptabilité ?",
                image: "comptabilite-1-1.jpg",
                texte: [
                  "La comptabilité enregistre toutes les opérations d'une entreprise : achats, ventes, salaires et dépenses.",
                  "Elle permet de savoir si l'entreprise gagne ou perd de l'argent, et de le prouver avec des documents.",
                ],
              },
            ],
          },
        ],
      },
      ...matieres([
        "Documentation commerciale",
        "Droit civil",
        "Fiscalité",
        "Mathématiques financières",
        "Correspondance commerciale française",
        "Correspondance commerciale anglaise",
        "Informatique",
      ]),
    ],
    "2ème": matieres([
      "Comptabilité générale",
      "Documentation commerciale",
      "Droit civil",
      "Fiscalité",
      "Mathématiques financières",
      "Correspondance commerciale",
      "Informatique",
    ]),
    "3ème": matieres([
      "Entrepreneuriat",
      "Droit des affaires",
      "Opérations de banque et de crédit",
      "Économie politique",
      "Comptabilité générale",
      "Fiscalité",
      "Mathématiques financières",
      "Correspondance commerciale",
    ]),
    "4ème": matieres([
      "Comptabilité analytique",
      "Organisation des entreprises",
      "Finances publiques",
      "Économie et développement",
      "Droit du travail",
      "Déontologie professionnelle",
      "Comptabilité générale",
      "Fiscalité",
      "Informatique",
      "Correspondance commerciale",
    ]),
  },

  "Électricité générale": {
    "1ère": [
      {
        nom: "Électricité générale",
        chapitres: [
          {
            titre: "Chapitre 1 : Le courant continu",
            lecons: [
              {
                titre: "Le courant électrique",
                image: "elec-1-1.jpg",
                texte: [
                  "Le courant électrique est un déplacement de charges électriques dans un conducteur, comme les électrons dans un fil de cuivre.",
                  "Il se mesure en ampères (A). Une lampe, un ventilateur ou un téléphone en charge utilisent tous du courant.",
                ],
              },
            ],
          },
        ],
      },
      ...matieres([
        "Technologie électrique",
        "Schémas électriques",
        "Atelier électrique",
        "Mécanique générale",
        "Atelier mécanique et technologie",
        "Dessin industriel",
      ]),
    ],
    "2ème": matieres([
      "Électricité générale",
      "Technologie électrique",
      "Schémas électriques",
      "Installations et montage-maintenance (IMM)",
      "Laboratoire électrique",
      "Atelier électrique",
      "Mécanismes",
      "Dessin industriel",
    ]),
    "3ème": matieres([
      "Électricité générale",
      "Machines électriques",
      "Électronique générale",
      "Technologie électrique",
      "Installations-maintenance (IMM)",
      "Dessin électrique",
      "Résistance des matériaux (RDM)",
      "Laboratoire et atelier électrique",
    ]),
    "4ème": matieres([
      "Machines électriques",
      "Applications de l'électricité",
      "Automatisme",
      "Électronique industrielle",
      "Mécanique appliquée",
      "Dessin électrique (projet)",
      "Laboratoire et atelier électrique",
    ]),
  },

  "Scientifique": {
    "1ère": matieres(SCIENCES),
    "2ème": matieres(SCIENCES),
    "3ème": matieres(SCIENCES),
    "4ème": matieres(SCIENCES),
  },

  "Construction cycle long": {
    "1ère": matieres([
      "Connaissance des matériaux",
      "Technologie de métier",
      "Mécanique générale",
      "Dessin technique",
      "Travaux pratiques",
    ]),
    "2ème": matieres([
      "Résistance des matériaux (RDM)",
      "Graphostatique",
      "Mécanique appliquée",
      "Technologie de métier",
      "Voies de communication",
      "Topographie",
      "Dessin de construction",
      "Travaux pratiques",
    ]),
    "3ème": matieres([
      "Béton armé",
      "Procédés généraux de construction",
      "Technologie des ponts et passerelles",
      "Voies de communication",
      "Assainissement",
      "Résistance des matériaux (RDM)",
      "Graphostatique",
      "Outillage de chantier et électricité",
      "Topographie",
      "Dessin de génie civil",
      "Travaux pratiques",
    ]),
    "4ème": matieres([
      "Béton armé",
      "Devis et métré",
      "Organisation et gestion de chantier",
      "Législation de la construction",
      "Procédés de construction",
      "Voies de communication",
      "Résistance des matériaux (RDM)",
      "Électricité",
      "Dessin de génie civil (projet)",
      "Travaux pratiques",
    ]),
  },
};
