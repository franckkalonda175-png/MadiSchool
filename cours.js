// ===== Programme de Madi School =====
// Pour ajouter une leçon, copie un bloc { titre, image, texte } dans la matière voulue.
// Les images se mettent à la racine du dépôt MadiSchool, avec le nom indiqué (ex. comptabilite-1-1.jpg).
// Les matières sont un premier jet : à vérifier avec le programme officiel de l'école.

const CLASSES = ["1ère", "2ème", "3ème", "4ème"];

const OPTIONS = [
  "Commercial et gestion",
  "Construction cycle long",
  "Électricité générale",
  "Scientifique",
];

// Crée une liste de matières sans leçons pour l'instant
const matieres = (noms) => noms.map((nom) => ({ nom, lecons: [] }));

const COMMUN_COMMERCE = ["Français", "Anglais", "Mathématiques", "Histoire", "Géographie", "Éducation civique et morale"];
const COMMUN_ELEC = ["Français", "Anglais", "Mathématiques", "Physique", "Éducation civique et morale"];

const PROGRAMME = {
  "Commercial et gestion": {
    "1ère": [
      ...matieres(COMMUN_COMMERCE),
      {
        nom: "Comptabilité",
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
      ...matieres(["Économie", "Informatique"]),
    ],
    "2ème": matieres([...COMMUN_COMMERCE, "Comptabilité", "Économie", "Informatique", "Droit commercial"]),
    "3ème": matieres([...COMMUN_COMMERCE, "Comptabilité", "Économie", "Droit commercial", "Calcul commercial"]),
    "4ème": matieres([...COMMUN_COMMERCE, "Comptabilité", "Économie", "Droit commercial", "Calcul commercial"]),
  },

  "Électricité générale": {
    "1ère": [
      ...matieres(COMMUN_ELEC),
      { nom: "Dessin technique", lecons: [] },
      {
        nom: "Technologie de l'électricité",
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
    "2ème": matieres([...COMMUN_ELEC, "Dessin technique", "Technologie de l'électricité", "Mesures électriques"]),
    "3ème": matieres([...COMMUN_ELEC, "Électrotechnique", "Schéma électrique", "Mesures électriques"]),
    "4ème": matieres([...COMMUN_ELEC, "Électrotechnique", "Machines électriques", "Installations électriques"]),
  },
};
