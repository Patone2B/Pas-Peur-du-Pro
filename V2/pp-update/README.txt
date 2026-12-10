PASPEURDUPRO 2.0 — PACK D'INTÉGRATION (10 décembre 2026)

IMPORTANT : ce ZIP n'est pas le dépôt complet. Le clonage réseau a échoué.
Le code public index.html, main.js, main.css a été consulté via GitHub.
Les tutoriels et images originaux doivent rester en place. Ne remplacez pas
la racine par ce ZIP. Aucun fichier distant n'a été modifié.

INSTALLATION
1. Télécharger le dépôt original : https://github.com/Patone2B/Pas-Peur-du-Pro
   bouton Code > Download ZIP. Décompresser. Conserver une copie intacte.
2. Décompresser ce pack à côté du dépôt, pas à l'intérieur.
3. Dans un terminal, exécuter (adapter les chemins) :
   python3 integrer.py /chemin/vers/Pas-Peur-du-Pro-main
   Windows : py integrer.py C:\chemin\vers\Pas-Peur-du-Pro-main
   Le script ajoute paspeur-v2/ et modifie uniquement index.html; une
   sauvegarde est créée à côté du dépôt. Le reste est conservé.
   Alternative manuelle : copier paspeur-v2/ à la racine du dépôt, ajouter
   un lien vers paspeur-v2/ dans index.html, retirer le bouton et le bloc
   Inteligence_Artificiel, le script ai-mistral.js et les mentions Mistral.
4. Examiner main.js et le dossier functions/ pour les références Mistral.
   Supprimer ai-mistral.js et uniquement les fonctions dédiées à Mistral
   après identification; leur contenu n'a pas été récupéré intégralement.
   Supprimer les secrets Mistral inutilisés dans Cloudflare (production ET
   prévisualisation). Ne jamais mettre la clé dans GitHub ou le navigateur.
   Le pack 2.0 lui-même n'utilise aucune API distante.
5. Tester localement depuis le dépôt : python3 -m http.server 8000
   puis http://localhost:8000/paspeur-v2/ et http://localhost:8000/
6. Publier sur une branche de test puis Cloudflare Pages (racine habituelle,
   pas de compilation supplémentaire). Préserver robots.txt, sitemap.xml,
   fichiers de validation Google/Bing. Ajouter l'URL /paspeur-v2/ au sitemap
   avec le vrai domaine canonique et vérifier Search Console.

CONTENU
paspeur-v2/index.html : structure de la nouvelle page
paspeur-v2/style.css : styles responsive clair/sombre
paspeur-v2/data.js : catalogue initial éditable
paspeur-v2/app.js : outils et interactions sans serveur
integrer.py : assistant d'intégration facultatif (Python standard)

LIMITES
Catalogue matériel initial, pas exhaustif. Les liens constructeurs sont des
catalogues généraux; les caractéristiques n'ont pas toutes été revérifiées
individuellement. Pas de certification de compatibilité ni de FPS. Les seuls
seuils numériques logiciels intégrés concernent LM Studio et Premiere 25.x,
issus des documents officiels liés dans data.js; le reste est informatif.
Les fiches modèles renvoient à leurs sources pour tailles/licences exactes.
Academy : 4 mini-parcours, pas les formations complètes prévues. Toolbox :
14 outils; PDF, QR, transcodage audio/vidéo, benchmark et studio non livrés.
Repair : 4 guides simples. Lab : liens de ressources, pas de téléchargements
originaux. Les sections sont des ancres d'une page, pas des pages SEO séparées.
Aucun compte. Progression/configuration/thème dans localStorage.
Le test micro demande HTTPS ou localhost. Canvas et plein écran dépendent
navigateur. Tests syntaxiques JS effectués; pas de test navigateur complet
ni d'intégration sur le dépôt réel, ni déploiement Cloudflare effectué.
