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

// ===== Comptabilité générale 1ère : cours complet =====
PROGRAMME["Commercial et gestion"]["1ère"].find((m) => m.nom === "Comptabilité générale").chapitres = [
["Notions d'entreprise", [
["Définition et rôle", "L'entreprise est une organisation qui réunit des moyens humains, matériels et financiers pour produire et vendre des biens ou des services.|Rôle économique : créer de la richesse et satisfaire des besoins. Rôle social : employer, payer des salaires et des impôts."],
["L'entreprise et son environnement", "L'entreprise vit avec des partenaires : clients, fournisseurs, travailleurs, banques, État et associés.|Son environnement est économique, juridique, social, technique et naturel. Elle doit s'y adapter."],
["Classification des entreprises", "Selon l'activité : primaire (agriculture, mines), secondaire (transformation), tertiaire (commerce, services).|Selon la taille : micro, petite, moyenne et grande entreprise.|Selon la forme juridique : entreprise individuelle ou société (SNC, SCS, SARL, SA, SAS).|Selon le propriétaire : privée, publique ou mixte."],
["Les fonctions internes", "Production, approvisionnement, commerciale, financière et administrative (prévoir, organiser, commander, coordonner, contrôler).|La fonction comptable enregistre les faits de toutes les autres."]]],
["Notions de comptabilité", [
["Définition et rôle", "La comptabilité enregistre, classe et résume en argent les opérations d'une entreprise.|Elle informe les dirigeants et les partenaires, calcule le résultat et sert de preuve."],
["Types de comptabilité", "Comptabilité générale : toutes les opérations avec l'extérieur.|Comptabilité analytique : les coûts et le prix de revient.|Comptabilité publique : les finances de l'État. Comptabilité nationale : l'économie du pays.|Comptabilité budgétaire : les prévisions et les écarts."],
["Objet de la comptabilité générale", "Donner une image fidèle du patrimoine, de la situation financière et du résultat de l'entreprise."],
["OHADA et principes du système comptable", "L'OHADA harmonise le droit des affaires de 17 États africains, dont la RDC. Son système comptable est le SYSCOHADA révisé, appliqué depuis 2018.|Principes : prudence, permanence des méthodes, spécialisation des exercices, coût historique, continuité d'exploitation, transparence."],
["Le travail du comptable", "Il rassemble et vérifie les pièces, les classe, les impute, les enregistre, contrôle les comptes et présente les états financiers.|Il doit être exact, ordonné, honnête et discret."]]],
["Les pièces justificatives", [
["Définition et sortes", "Une pièce justificative est un document qui prouve une opération.|Externes : facture d'achat, relevé bancaire. Internes : facture de vente, bon de caisse, fiche de paie.|Autres exemples : bon de commande, bon de livraison, reçu, chèque, facture d'avoir."],
["Obligations légales", "Toute écriture doit s'appuyer sur une pièce datée et identifiable.|Les pièces et les livres se conservent pendant 10 ans."],
["Traitement et pré-comptabilisation", "Vérifier la pièce (date, parties, montants, calculs), la trier, la numéroter et la classer par ordre chronologique.|Pré-comptabilisation : noter sur la pièce les comptes à débiter et à créditer avant l'enregistrement."]]],
["Les flux économiques", [
["Définition et types", "Un flux est un mouvement de biens, de services ou d'argent entre deux agents.|Flux réel : biens et services. Flux monétaire : argent, créances et dettes.|Flux externe : avec l'extérieur. Flux interne : à l'intérieur de l'entreprise."],
["Analyse des flux", "Chaque flux a une origine (ressource) et une destination (emploi). Total des emplois = total des ressources.|Exemple : achat au comptant de marchandises pour 100 000 FC. Ressource : caisse. Emploi : achat de marchandises."],
["Enregistrement des flux dans les comptes", "La ressource s'inscrit au crédit, l'emploi au débit.|Exemple : débit 601 Achats de marchandises 100 000 ; crédit 571 Caisse 100 000."]]],
["Le compte et la partie double", [
["Définition, terminologie et présentation", "Le compte est un tableau qui suit les variations d'un élément. Il a un numéro et un intitulé.|Présentation en T : Débit à gauche, Crédit à droite.|Débiter : inscrire à gauche. Créditer : inscrire à droite. Solde : différence entre les deux totaux, débiteur ou créditeur."],
["Fonctionnement des comptes", "Actif : augmente au débit, diminue au crédit.|Passif : augmente au crédit, diminue au débit.|Charges : au débit. Produits : au crédit."],
["Partie double et jeu des comptes", "Toute opération touche au moins deux comptes et le total des débits égale le total des crédits.|Exemple : l'exploitant apporte 500 000 FC en caisse. Débit 571 Caisse, crédit 101 Capital."],
["Le ticket comptable et applications", "Le ticket comptable (ou pièce d'imputation) indique la date, le libellé, les comptes et les montants à enregistrer.|Application : retrait de 50 000 FC de la banque pour la caisse.|Corrigé : débit 571 Caisse 50 000 ; crédit 521 Banques 50 000."]]],
["Le plan comptable", [
["Codification et classification", "Le plan comptable est la liste organisée des comptes. Le premier chiffre indique la classe, les suivants précisent le compte (4, puis 41, puis 411).|Classes de bilan : 1 à 5. Classes de gestion : 6 à 8. Classe 9 : engagements et comptabilité analytique."],
["Nomenclature des comptes", "1 Ressources durables ; 2 Actif immobilisé ; 3 Stocks ; 4 Tiers ; 5 Trésorerie.|6 Charges et 7 Produits des activités ordinaires ; 8 Autres charges et produits.|Exemples : 101 Capital, 311 Marchandises, 401 Fournisseurs, 411 Clients, 521 Banques, 571 Caisse, 601 Achats, 701 Ventes."]]],
["Le journal", [
["Définition, sortes et présentation", "Le journal est le livre où les opérations sont enregistrées jour par jour.|Sortes : journal unique (général), journaux auxiliaires, journal centralisateur.|Chaque article contient : date, numéros et intitulés des comptes, montants au débit et au crédit, libellé et référence de la pièce."],
["Règles, libellés et contrôles", "Écrire dans l'ordre des dates, sans blanc, rature ni effacement. On inscrit d'abord les comptes débités, puis les comptes crédités.|Le libellé explique l'opération : « Facture n° 15 du fournisseur Kabila ».|Contrôle : additionner tous les débits, puis tous les crédits. Les deux totaux doivent être égaux."],
["Applications", "Le 3 mai, vente au comptant de marchandises pour 80 000 FC.|Corrigé : débit 571 Caisse 80 000 ; crédit 701 Ventes de marchandises 80 000 ; libellé : vente au comptant."]]],
["Opérations d'achat et de vente", [
["Généralités", "La facture montre le prix, les réductions, les frais et la TVA (16 % en RDC).|Réductions commerciales : rabais, remise, ristourne. Réduction financière : escompte."],
["Opérations d'achat", "Achat à crédit : débit 601 Achats de marchandises ; crédit 401 Fournisseurs.|Avec TVA, on débite aussi 4452 TVA récupérable et le fournisseur est crédité du montant total."],
["Opérations de vente", "Vente à crédit : débit 411 Clients ; crédit 701 Ventes de marchandises.|Avec TVA, le client est débité du total et on crédite 4431 TVA facturée."],
["Applications", "Achat à crédit de 200 000 FC hors TVA, TVA 16 %.|Corrigé : TVA = 32 000. Débit 601 : 200 000 ; débit 4452 : 32 000 ; crédit 401 : 232 000."]]],
["Rapprochement et journaux auxiliaires", [
["Rapprochement des comptes de tiers", "On compare le compte tenu par l'entreprise avec le relevé envoyé par le tiers (client, fournisseur).|L'état de rapprochement liste les écarts : facture ou paiement oublié, erreur de montant.|Application : notre compte indique une dette de 300 000, le fournisseur réclame 340 000. Il faut chercher la pièce de 40 000."],
["Les journaux auxiliaires", "Ils divisent le travail : achats, ventes, caisse, banque et opérations diverses."],
["Le journal centralisateur", "À la fin de la période, on y reporte les totaux de chaque journal auxiliaire.|Ses totaux débit et crédit doivent être égaux.|Application : achats du mois 900 000 à crédit. Centralisation : débit 601, crédit 401, 900 000."]]],
["Le grand livre et la balance", [
["Le grand livre", "C'est l'ensemble des comptes de l'entreprise.|Sortes : livre relié, fiches, feuilles mobiles, grand livre informatisé ; général ou auxiliaires.|On reporte chaque montant du journal dans le compte concerné, avec la date et le libellé."],
["La balance", "Tableau de tous les comptes avec leurs totaux et leurs soldes.|Sortes : à 4, 6 ou 8 colonnes ; avant ou après inventaire.|Présentation à 4 colonnes : total débit, total crédit, solde débiteur, solde créditeur."],
["Applications", "Comptes : Caisse débit 500 000, crédit 100 000 ; Capital crédit 500 000 ; Achats débit 100 000.|Corrigé : soldes débiteurs 400 000 + 100 000 = 500 000 ; solde créditeur 500 000. La balance est équilibrée."]]],
["Correction des erreurs", [
["Définition et sortes d'erreurs", "Une erreur est une inscription inexacte dans les livres.|Sortes : montant faux, mauvais compte, sens inversé, omission, double enregistrement. La balance ne les détecte pas toutes."],
["Correction des erreurs", "On ne rature pas et on n'efface pas.|Méthode OHADA : réécrire l'écriture fausse en négatif, puis passer l'écriture correcte.|Autre méthode étudiée : la contre-passation (inverser débit et crédit).|Montant trop faible : écriture complémentaire. Omission : enregistrer l'opération."],
["Applications", "Une vente au comptant de 45 000 a été enregistrée pour 54 000.|Corrigé : passer 571 et 701 pour -54 000, puis débit 571 et crédit 701 pour 45 000."]]]
].map(([titre, l]) => ({ titre, lecons: l.map(([t, x]) => ({ titre: t, texte: x.split("|") })) }));
