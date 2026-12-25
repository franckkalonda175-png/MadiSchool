// ===== Programme de Madi School =====
// Structure : matière → chapitres → leçons.
// Pour ajouter une leçon, copie un bloc { titre, image, texte } dans la liste "lecons" du chapitre.
// Les images se mettent à la racine du dépôt MadiSchool, avec le nom indiqué (ex. comptabilite-1-1.jpg).
// Les matières et les titres de chapitres sont un premier jet : à vérifier avec le programme officiel.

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

const COMMUN_COMMERCE = ["Français", "Anglais", "Mathématiques", "Histoire", "Géographie", "Éducation civique et morale"];
const COMMUN_ELEC = ["Français", "Anglais", "Mathématiques", "Physique", "Éducation civique et morale"];

const PROGRAMME = {
  "Commercial et gestion": {
    "1ère": [
      ...matieres(COMMUN_COMMERCE),
      {
        nom: "Comptabilité",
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
      ...matieres(["Économie", "Informatique"]),
    ],
    "2ème": matieres([...COMMUN_COMMERCE, "Comptabilité", "Économie", "Informatique", "Droit commercial"]),
    "3ème": matieres([...COMMUN_COMMERCE, "Comptabilité", "Économie", "Droit commercial", "Calcul commercial"]),
    "4ème": matieres([...COMMUN_COMMERCE, "Comptabilité", "Économie", "Droit commercial", "Calcul commercial"]),
  },

  "Électricité générale": {
    "1ère": [
      ...matieres(COMMUN_ELEC),
      { nom: "Dessin technique", chapitres: [] },
      {
        nom: "Technologie de l'électricité",
        chapitres: [
          {
            titre: "Chapitre 1 : Notions de base",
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
    ],
    "2ème": matieres([...COMMUN_ELEC, "Dessin technique", "Technologie de l'électricité", "Mesures électriques"]),
    "3ème": matieres([...COMMUN_ELEC, "Électrotechnique", "Schéma électrique", "Mesures électriques"]),
    "4ème": matieres([...COMMUN_ELEC, "Électrotechnique", "Machines électriques", "Installations électriques"]),
  },
};
