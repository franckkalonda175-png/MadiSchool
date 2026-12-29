// Quiz : [chapitre, [ [question, bonne réponse, fausse, fausse], ... ]]
const QUIZ = { "Commercial et gestion": { "1ère": [
["Notions d'entreprise", [
["Le but principal d'une entreprise commerciale est de", "réaliser un bénéfice", "distribuer des dons", "voter les lois"],
["L'agriculture appartient au secteur", "primaire", "secondaire", "tertiaire"],
["Acheter et vendre relève de la fonction", "commerciale", "de production", "administrative"]]],
["Notions de comptabilité", [
["La comptabilité générale donne une image fidèle", "du patrimoine et du résultat", "de la météo", "des seuls salaires"],
["La comptabilité qui calcule les coûts est", "analytique", "publique", "nationale"],
["La RDC applique le système comptable", "SYSCOHADA", "d'aucun traité", "de chaque commune"]]],
["Les pièces justificatives", [
["Une pièce justificative sert à", "prouver une opération", "décorer le bureau", "remplacer la caisse"],
["Une facture reçue d'un fournisseur est une pièce", "externe", "interne", "sans valeur"],
["Les pièces se conservent pendant", "10 ans", "1 mois", "1 an"]]],
["Les flux économiques", [
["Un mouvement de marchandises est un flux", "réel", "monétaire", "nul"],
["La destination d'un flux s'appelle", "l'emploi", "la ressource", "le solde"],
["Total des emplois est égal au total des", "ressources", "salaires", "stocks"]]],
["Le compte et la partie double", [
["Le côté gauche d'un compte en T est le", "débit", "crédit", "solde"],
["Un compte d'actif augmente au", "débit", "crédit", "libellé"],
["En partie double, le total des débits", "égale le total des crédits", "dépasse toujours les crédits", "est toujours nul"]]],
["Le plan comptable", [
["Le compte 571 désigne", "la caisse", "les clients", "le capital"],
["Les charges des activités ordinaires sont en classe", "6", "7", "2"],
["Le compte 401 désigne", "les fournisseurs", "la banque", "les marchandises"]]],
["Le journal", [
["Le journal enregistre les opérations", "par ordre de date", "par ordre alphabétique", "par montant"],
["Dans un article du journal, on écrit d'abord", "le compte débité", "le compte crédité", "la balance"],
["Dans le journal, les ratures sont", "interdites", "obligatoires", "conseillées"]]],
["Achats et ventes", [
["Le taux normal de la TVA en RDC est", "16 %", "5 %", "30 %"],
["Une vente de marchandises se crédite au compte", "701", "601", "401"],
["L'escompte est une réduction", "financière", "de poids", "de salaire"]]],
["Rapprochement et journaux auxiliaires", [
["Le rapprochement d'un compte de tiers sert à", "trouver les écarts", "payer l'impôt", "créer un capital"],
["Les ventes à crédit vont au journal", "des ventes", "de caisse", "des achats"],
["Les totaux des journaux auxiliaires sont repris au journal", "centralisateur", "de banque", "des achats"]]],
["Grand livre et balance", [
["L'ensemble des comptes forme", "le grand livre", "le ticket", "la facture"],
["La balance vérifie l'égalité des", "débits et crédits", "clients et fournisseurs", "prix et quantités"],
["Une balance équilibrée", "peut encore cacher des erreurs", "prouve que tout est juste", "remplace le journal"]]],
["Correction des erreurs", [
["Une écriture fausse ne doit pas être", "effacée", "corrigée", "signalée"],
["La méthode OHADA corrige d'abord par une écriture", "en négatif", "au crayon", "en double"],
["Une opération oubliée est une erreur", "d'omission", "de sens", "de calcul de TVA"]]]
] } };

// Autres cours de 1ère (pour mélanger les questions)
const QUIZ_AUTRES = { "Commercial et gestion": { "1ère": [
["Droit civil", [["On devient majeur en RDC à", "18 ans", "15 ans", "25 ans"], ["Une personne morale est par exemple", "une société", "un élève", "une table"]]],
["Fiscalité", [["La TVA est un impôt", "indirect", "direct", "facultatif"], ["L'impôt sert surtout à financer", "les dépenses publiques", "les dettes privées", "la publicité"]]],
["Informatique", [["Le cerveau de l'ordinateur est", "le processeur", "l'écran", "la souris"], ["Un tableur sert surtout à", "faire des calculs", "retoucher des photos", "téléphoner"]]],
["Mathématiques financières", [["15 % de 200 000 FC font", "30 000 FC", "15 000 FC", "3 000 FC"], ["L'intérêt simple de 100 000 FC à 10 % pendant 2 ans est", "20 000 FC", "10 000 FC", "21 000 FC"]]],
["Documentation commerciale", [["Le document qui réclame le prix d'une vente est", "la facture", "le bon de commande", "le curriculum vitae"], ["Le document qui accompagne les marchandises livrées est", "le bon de livraison", "le relevé bancaire", "la fiche de paie"]]]
] } };
