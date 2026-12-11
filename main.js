// ================== 1) QUIZ — Mappage + base de données ==================

/* 1) Mappage des IDs de sections -> clés de quiz */
const QUIZ_KEYS = {
  "fusion-360": "fusion360",
  "adobe-premiere-pro": "premiere",
  "blueprint-unreal-engine": "blueprint",
  "adobe-media-encodeur": "media-encoder",
  "lm-studio": "lm-studio",
  "garageband": "garageband",
  "ableton": "ableton",
  "github": "github",
  "adobe-dreamweaver": "dreamweaver",
  "Da Vinci": "davinci"
};

/* 2) Base de données des quiz (questions par logiciel) */
const quizDB = {
  // 🎬 Premiere Pro
  "premiere": [
    {
      q: "Comment s’appelle la fonctionnalité qui permet de rendre une image en noir et blanc, ou au contraire de la rendre plus saturée ?",
      choices: ["Modification de rush", "Colorimétrie", "Colorisation"],
      correct: 1,
      explain: "💬 Cette fonction sert à corriger ou modifier les couleurs d’une image : on peut la rendre plus froide, plus chaude, en noir et blanc ou plus saturée."
    },
    {
      q: "Dans le jargon du montage vidéo, comment s’appelle une vidéo non montée ?",
      choices: ["Un plan", "Une vidéo", "Un rush"],
      correct: 2,
      explain: "💬 En montage, un rush est une vidéo brute, non montée ; c’est la matière première du projet."
    },
    {
      q: "Dans quel onglet se situe « Rendu de l’entrée à la sortie » ?",
      choices: ["Rendu", "Exportation", "Séquence"],
      correct: 2,
      explain: "💬 L’option se trouve dans l’onglet Séquence, car elle concerne la lecture/rendu de la timeline."
    },
    {
      q: "Comment s’appelle la fonctionnalité qui permet de couper un rush en deux ?",
      choices: ["Un cut", "Un ciseau", "Couper un rush"],
      correct: 0,
      explain: "💬 Faire un cut, c’est couper un clip en deux (outil Rasoir, touche C) pour monter plus précisément."
    },
    {
      q: "Dans quel onglet trouve-t-on, par exemple, la réverbération, les transitions ou encore le fondu exponentiel ?",
      choices: ["Onglet Effets", "Onglet Options d’effet", "Onglet Modification de rush"],
      correct: 0,
      explain: "💬 Ces éléments se trouvent dans l’onglet Effets (audio/vidéo)."
    }
  ],

  // ⚙ Fusion 360
  "fusion360": [
    {
      q: "Après avoir dessiné sur une face en 2D, sur quel bouton faut-il appuyer ?",
      choices: ["Terminer l’esquisse", "Finir l’esquisse", "Continuer"],
      correct: 0,
      explain: "💬 On valide le sketch avec « Terminer l’esquisse » pour passer à la 3D."
    },
    {
      q: "À quoi sert Fusion 360 ?",
      choices: ["Monter une vidéo", "Utiliser une IA en local", "Modéliser des objets, et éventuellement les imprimer ensuite"],
      correct: 2,
      explain: "💬 CAO/FAO : on conçoit des objets 3D et on peut les préparer pour l’impression 3D."
    },
    {
      q: "Comment s’appelle la fonctionnalité qui permet d’arrondir les angles ?",
      choices: ["Un congé", "Une extrusion", "Un arrondissement"],
      correct: 0,
      explain: "💬 Le congé arrondit les arêtes/coins d’une pièce."
    },
    {
      q: "Quel est le fichier le plus pris en charge par le plus de logiciels ?",
      choices: ["STL", "OBJ", "3MF"],
      correct: 0,
      explain: "💬 STL est le format le plus universel, surtout pour l’impression 3D."
    },
    {
      q: "Quelle fonctionnalité permet de “nettoyer” et d’obtenir un aperçu plus propre du modèle 3D afin de voir ce que cela donnera réellement ?",
      choices: ["Un rendu", "Un nettoyage", "Il faut un logiciel externe pour le faire"],
      correct: 0,
      explain: "💬 Il est possible de demander à Fusion 360, dans l’onglet Rendu, d’effectuer un rendu. Vous allez voir : c’est très classe."
    }
  ],

  // 💻 Dreamweaver
  "dreamweaver": [
    {
      q: "À quoi sert Adobe Dreamweaver ?",
      choices: ["Coder en HTML", "Modéliser", "Faire du mixage audio"],
      correct: 0,
      explain: "💬 Dreamweaver sert à créer/éditer du HTML/CSS/JS et prévisualiser le rendu."
    },
    {
      q: "Quelle est la touche qui permet d’afficher la page web dans le navigateur ?",
      choices: ["F12", "Impr Écran", "F9"],
      correct: 0,
      explain: "💬 F12 lance l’aperçu dans le navigateur."
    },
    {
      q: "Que permet le bouton Fractionner ?",
      choices: [
        "Permet de fractionner son code HTML",
        "N’affiche qu’une partie visuelle du code HTML",
        "Permet d’afficher à la fois le code HTML et une vue visuelle du site web"
      ],
      correct: 2,
      explain: "💬 Vue fractionnée = code + rendu visuel côte à côte."
    },
    {
      q: "Dreamweaver affiche-t-il en couleur la syntaxe HTML ?",
      choices: ["Oui", "Non"],
      correct: 0,
      explain: "💬 Oui, coloration syntaxique (balises, attributs, contenu) pour mieux lire le code."
    },
    {
      q: "Quelle est l’extension d’un fichier HTML ?",
      choices: [".html", ".web", ".codehtml"],
      correct: 0,
      explain: "💬 Les fichiers web de base portent l’extension .html."
    }
  ],

  // 🌐 GitHub
  "github": [
    {
      q: "GitHub permet-il de publier une page web ?",
      choices: ["Oui", "Non"],
      correct: 0,
      explain: "💬 Oui, via GitHub Pages pour un site statique (HTML/CSS/JS) gratuit."
    },
    {
      q: "Quel langage GitHub accepte-t-il ?",
      choices: ["Uniquement le HTML", "HTML et Python", "Tous les langages de programmation"],
      correct: 2,
      explain: "💬 GitHub héberge tous les langages (Python, JS, C#, etc.)."
    },
    {
      q: "Qu’est-ce qu’un dépôt (repository) ?",
      choices: [
        "Un endroit où sont stockées des marchandises",
        "Un endroit où stocker des fichiers de code",
        "Ce mot n’existe pas"
      ],
      correct: 1,
      explain: "💬 Un dépôt contient les fichiers et l’historique d’un projet."
    },
    {
      q: "Quel type de site peut-on héberger gratuitement ?",
      choices: ["Tous", "Aucun", "Un site web statique (HTML/CSS/JS)"],
      correct: 2,
      explain: "💬 GitHub Pages héberge des sites statiques (HTML/CSS/JS)."
    },
    {
      q: "À qui appartient GitHub ?",
      choices: ["Apple", "Amazon", "Microsoft"],
      correct: 2,
      explain: "💬 GitHub appartient à Microsoft depuis le 4 juin 2018, pour un montant total de 7,5 milliards de dollars."
    }
  ],

  // 🎥 DaVinci Resolve
  "DaVinci-Resolve": [
    {
      q: "Quelle est la page du logiciel dédiée à la correction colorimétrique ?",
      choices: ["Edit", "Fusion", "Color"],
      correct: 2,
      explain: "💬 La page Color est dédiée à la correction colorimétrique."
    },
    {
      q: "Que permet la section Fusion dans DaVinci Resolve ?",
      choices: ["Le compositing et les effets visuels", "Le montage audio", "Le mixage rapide"],
      correct: 1,
      explain: "💬 Fusion = VFX/compositing 2D/3D (incrustations, animations, etc.)."
    },
    {
      q: "Quelle est la différence entre les onglets Edit et Cut ?",
      choices: [
        "Cut = montage rapide, Edit = montage complet et détaillé",
        "Edit = effets spéciaux",
        "Cut = mixage audio"
      ],
      correct: 1,
      explain: "💬 Cut pour aller vite ; Edit pour les montages complexes et précis."
    },
    {
      q: "Dans la page Delivery, que peut-on définir avant d’exporter la vidéo ?",
      choices: [
        "Le codec, la résolution et le nom du fichier",
        "Uniquement le nom du projet",
        "Le thème du rendu"
      ],
      correct: 1,
      explain: "💬 Delivery règle format/codec, résolution, destination/nom de fichier."
    },
    {
      q: "Peut-on ajouter du texte sur une vidéo ?",
      choices: ["Oui", "Non", "Peut-être"],
      correct: 1,
      explain: "💬 Oui, sur DaVinci Resolve, il est possible d’ajouter du texte sur n’importe quel média, que ce soit une image ou une vidéo."
    }
  ],

  // 🧩 Adobe Media Encoder
  "media-encoder": [
    {
      q: "Quelles options influencent principalement la taille finale du fichier ?",
      choices: ["Résolution et débit (bitrate)", "Durée du projet", "Type de piste audio"],
      correct: 0,
      explain: "💬 Plus la résolution et le bitrate sont élevés, plus le fichier est lourd."
    },
    {
      q: "Quel est le rôle d’Adobe Media Encoder dans la suite Adobe ?",
      choices: [
        "Convertir et encoder les fichiers vidéo",
        "Créer des montages",
        "Gérer les effets spéciaux"
      ],
      correct: 0,
      explain: "💬 Il encode/convertit les projets vers des fichiers vidéo diffusables."
    },
    {
      q: "Pourquoi l’utiliser plutôt que l’export direct dans Premiere Pro ?",
      choices: [
        "Pour continuer à travailler pendant l’encodage",
        "Pour accélérer la lecture",
        "Pour ajouter des transitions"
      ],
      correct: 0,
      explain: "💬 Il libère Premiere Pro et gère plusieurs exports en file d’attente."
    },
    {
      q: "Quelle est la fonction de la file d’attente (queue) dans Adobe Media Encoder ?",
      choices: [
        "Exporter plusieurs projets automatiquement",
        "Supprimer les fichiers inutiles",
        "Rendre en haute qualité"
      ],
      correct: 0,
      explain: "💬 La queue enchaîne des rendus sans intervention."
    },
    {
      q: "Sur Adobe Media Encoder, puis-je exporter ou convertir des fichiers uniquement s’ils sont au format vidéo (MP4, MOV…) ?",
      choices: ["Oui", "Non, cela fonctionne pour tout", "Oui, mais il faut acheter un abonnement en plus du logiciel"],
      correct: 1,
      explain: "💬 Adobe Media Encoder permet également de convertir des fichiers audio ou même des fichiers image."
    }
  ],

  // 🧠 LM Studio
  "lm-studio": [
    {
      q: "À quoi sert LM Studio et pourquoi le qualifie-t-on d’application d’IA locale ?",
      choices: [
        "Pour chatter en ligne",
        "Pour héberger un site web",
        "Pour utiliser une IA sur son ordinateur sans Internet"
      ],
      correct: 2,
      explain: "💬 LM Studio exécute des modèles d’IA localement, sans cloud."
    },
    {
      q: "Quelle est la différence entre un modèle téléchargé localement et un modèle hébergé en ligne ?",
      choices: ["Aucune", "Le local s’exécute sur ton PC ; l’en ligne sur un serveur distant", "Le modèle en ligne est plus petit"],
      correct: 1,
      explain: "💬 Local = autonomie/confidentialité ; en ligne = dépend du réseau/serveur."
    },
    {
      q: "Quel rôle jouent le CPU, la RAM et le GPU dans le fonctionnement de LM Studio ?",
      choices: [
        "Ils affichent le site web",
        "Ils exécutent et accélèrent le calcul des modèles",
        "Ils stockent les prompts"
      ],
      correct: 1,
      explain: "💬 CPU/GPU calculent l’inférence ; la RAM stocke le modèle et le contexte."
    },
    {
      q: "Pourquoi est-il important d’« éjecter » le modèle lorsqu’on ne l’utilise plus ?",
      choices: [
        "Pour libérer la mémoire et éviter de ralentir l’ordinateur",
        "Pour sauvegarder la conversation",
        "Pour éteindre le GPU"
      ],
      correct: 0,
      explain: "💬 Éjecter libère la RAM et évite la saturation du système."
    },
    {
      q: "LM Studio est-il un logiciel gratuit et légal ?",
      choices: ["Oui", "Non", "Il est légal mais payant"],
      correct: 0,
      explain: "💬 LM Studio est gratuit et légal. Il permet d’installer une IA en local gratuitement. Les modèles proposés sont également gratuits et conformes à leurs licences."
    }
  ],

  // 🧱 Blueprint (Unreal Engine)
  "blueprint": [
    {
      q: "Qu’est-ce qu’un Blueprint dans Unreal Engine et à quoi sert-il ?",
      choices: [
        "Un script visuel qui permet de créer des interactions sans coder",
        "Un modèle 3D",
        "Un plan de caméra"
      ],
      correct: 1,
      explain: "💬 Blueprint = programmation visuelle via nœuds logiques."
    },
    {
      q: "Comment se connectent les nœuds entre eux dans l’éditeur Blueprint ?",
      choices: [
        "Avec des fils (wires) reliant les entrées et sorties",
        "Par clic droit",
        "Automatiquement"
      ],
      correct: 1,
      explain: "💬 Les fils transportent le flux d’exécution et les données entre nœuds."
    },
    {
      q: "Pourquoi le système Blueprint est-il considéré comme visuel et accessible pour les débutants ?",
      choices: [
        "Parce qu’il utilise du texte simple",
        "Parce qu’il remplace le code par des blocs graphiques",
        "Parce qu’il est gratuit"
      ],
      correct: 1,
      explain: "💬 Pas de code texte : on relie des blocs, idéal pour débuter."
    },
    {
      q: "Donne un exemple d’action simple que l’on peut créer avec un Blueprint (ex. : ouvrir une porte, déplacer un objet).",
      choices: [
        "Faire apparaître un menu",
        "Ouvrir une porte quand le joueur s’approche",
        "Changer la langue du jeu"
      ],
      correct: 1,
      explain: "💬 Exemple classique : trigger + action « ouvrir la porte »."
    },
    {
      q: "Le Blueprint remplace-t-il le C++ ?",
      choices: ["Oui", "Non", "Il est complémentaire et accessible aux débutants."],
      correct: 2,
      explain: "💬 Le Blueprint simplifie la création sans code, mais le C++ reste nécessaire pour les fonctions avancées."
    }
  ]
};



// ================== 2) QUIZ — Injection + logique ==================

/* 3) Injection auto d’un bouton "Quiz [logiciel]" dans chaque .content */
(function injectQuizButtons(){
  document.querySelectorAll('.content[id]').forEach(section=>{
    const id = section.id;
    const key = QUIZ_KEYS[id];
    if(!key) return;

    // Crée la petite barre si absente
    let bar = section.querySelector('.section-toolbar');
    if(!bar){
      bar = document.createElement('div');
      bar.className = 'section-toolbar';
      section.prepend(bar);
    }
    // Ajoute le bouton s’il n’existe pas
    if(!bar.querySelector('.quiz-mini')){
      const btn = document.createElement('button');
      btn.className = 'quiz-mini';
      btn.dataset.quiz = key;
      btn.textContent = '🧩 Quiz ' + labelForKey(key);
      btn.addEventListener('click', ()=> openQuiz(key));
      bar.appendChild(btn);
    }
  });
})();

/* 4) Logique du quiz (aucun auto-lancement) */
let currentQuizKey = null, currentIndex = 0, answers = [];
const modal = document.getElementById('quizModal');
const bodyEl = document.getElementById('quizBody');
const titleEl = document.getElementById('quizTitle');
const barEl = document.getElementById('quizProgressBar');
const btnPrev = document.getElementById('quizPrev');
const btnNext = document.getElementById('quizNext');
const btnSubmit = document.getElementById('quizSubmit');

function labelForKey(key){
  const map = {
    "fusion360":"Fusion 360",
    "premiere":"Premiere Pro",
    "blueprint":"Blueprint",
    "media-encoder":"Media Encoder",
    "lm-studio":"LM Studio",
    "garageband":"GarageBand",
    "ableton":"Ableton",
    "github":"GitHub",
    "dreamweaver":"Dreamweaver",
    "davinci":"DaVinci Resolve",
    "general":"Général"
  };
  return map[key] || key;
}

function openQuiz(key){
  const data = quizDB[key] || [];
  if(!data.length){
    alert("Aucune question définie pour ce quiz (complète la base de données dans le code).");
    return;
  }
  currentQuizKey = key;
  currentIndex = 0;
  answers = new Array(data.length).fill(null);
  titleEl.textContent = "Quiz — " + labelForKey(key);
  renderQuestion();
  modal.setAttribute('open',''); // affiche le modal
  document.body.style.overflow = 'hidden';
}

function closeQuiz(){
  modal.removeAttribute('open');
  document.body.style.overflow = '';
}

function renderQuestion(){
  const data = quizDB[currentQuizKey];
  const q = data[currentIndex];
  const total = data.length;

  barEl.style.width = (currentIndex/total*100) + "%";
  btnPrev.disabled = currentIndex === 0;
  btnNext.hidden = currentIndex >= total-1;
  btnSubmit.hidden = !(currentIndex === total-1);

  const selected = answers[currentIndex];
  const optionsHTML = q.choices.map((c,i)=>`
    <label class="quiz-option">
      <input type="radio" name="quizOption" value="${i}" ${selected===i ? 'checked':''}/>
      <span>${c}</span>
    </label>`).join("");

  bodyEl.innerHTML = `
    <div class="quiz-q">
      <p><strong>Question ${currentIndex+1}/${total}</strong><br>${q.q}</p>
      <div class="quiz-options">${optionsHTML}</div>
    </div>`;

  bodyEl.querySelectorAll('input[name="quizOption"]').forEach(inp=>{
    inp.addEventListener('change', e=>{
      answers[currentIndex] = parseInt(e.target.value,10);
    });
  });
}

btnPrev.addEventListener('click', ()=>{
  if(currentIndex>0){
    currentIndex--;
    renderQuestion();
  }
});

btnNext.addEventListener('click', ()=>{
  const data = quizDB[currentQuizKey];
  if(answers[currentIndex]==null){
    alert("Sélectionne une réponse avant de continuer.");
    return;
  }
  if(currentIndex < data.length-1){
    currentIndex++;
    renderQuestion();
  }
});

btnSubmit.addEventListener('click', ()=>{
  const data = quizDB[currentQuizKey];
  if(answers[currentIndex]==null){
    alert("Sélectionne une réponse avant de valider.");
    return;
  }
  let score=0;
  const details = data.map((q,i)=>{
    const ok = (answers[i]===q.correct);
    if(ok) score++;
    const chosen = answers[i]!=null ? q.choices[answers[i]] : "—";
    const correct = q.choices[q.correct];
    const exp = q.explain ? `<div><em>${q.explain}</em></div>` : "";
    return `<li><strong>Q${i+1}.</strong> ${ok?"✅ ":"❌ "} Votre réponse: <strong>${chosen}</strong> • Réponse: <strong>${correct}</strong>${exp}</li>`;
  }).join("");

  bodyEl.innerHTML = `
    <div class="quiz-result">
      <p><strong>Résultat:</strong> ${score}/${data.length}</p>
      <ol>${details}</ol>
      <p>Tu peux fermer la fenêtre et relancer un autre quiz depuis son bouton.</p>
    </div>`;
  barEl.style.width = "100%";
  btnPrev.disabled = true;
  btnNext.hidden = true;
  btnSubmit.hidden = true;
});

/* Fermer en cliquant hors de la carte */
modal.addEventListener('click', (e)=>{
  if(e.target.id === 'quizModal') closeQuiz();
});


// ================== 3) Affichage des sections (.round-button) ==================

function showContent(id) {
  const anniversary = document.getElementById("pp-anniversaire");
  if (anniversary) anniversary.hidden = true;
  document.querySelectorAll(".pp-menu-active").forEach(b => b.classList.remove("pp-menu-active"));
  const contents = document.querySelectorAll('.content');
  contents.forEach(content => {
    content.classList.remove('active');
  });
  const selectedContent = document.getElementById(id);
  if(selectedContent){
    selectedContent.classList.add('active');
  }
}


// ================== 4) Thème clair/sombre + bouton mail ==================

(function(){
  const root = document.documentElement;
  if(!root.hasAttribute('data-theme')) root.setAttribute('data-theme','light');

  // Theme
  const THEME_KEY = 'site-theme';
  const themeBtn = document.getElementById('themeBtn');
  const themeLabel = document.getElementById('themeLabel');

  function applyTheme(theme){
    root.setAttribute('data-theme', theme);
    if(themeLabel) themeLabel.textContent = theme === 'dark' ? 'Mode clair' : 'Mode sombre';
    try{ localStorage.setItem(THEME_KEY, theme); }catch{}
  }

  let stored = null;
  try{
    stored = localStorage.getItem(THEME_KEY);
  }catch{}

  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(stored || (prefersDark ? 'dark' : 'light'));

  themeBtn && themeBtn.addEventListener('click', ()=>{
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  });

  // Mail
  const DEFAULT_EMAIL = 'paspeurdupro@gmail.com';
  function buildMailtoLink(toEmail){
    const subject = 'Demande d’aide — Page Aides Logicielles';
    const selection = window.getSelection ? String(window.getSelection()) : '';
    const page = location.href;
    const parts = [
      'Bonjour,',
      '',
      'Je vous écris depuis la page d’aides logicielles.',
      selection ? 'Texte sélectionné :\n' + selection : '',
      'Page : ' + page
    ].filter(Boolean);
    const body = encodeURIComponent(parts.join('\n'));
    return `mailto:${encodeURIComponent(toEmail)}?subject=${encodeURIComponent(subject)}&body=${body}`;
  }

  const mailBtn = document.getElementById('mailBtn');
  mailBtn && mailBtn.addEventListener('click', ()=>{
    const to = prompt('Adresse e-mail du destinataire :', DEFAULT_EMAIL);
    if(!to) return;
    window.location.href = buildMailtoLink(to.trim());
  });
})();


// ================== 5) Légende + barre d’infos (anecdotes) ==================

document.addEventListener('DOMContentLoaded', function() {
  // 1⃣ Déplacement de la légende en dehors du container
  const container = document.querySelector('.button-container');
  const legend = document.querySelector('.legend-aide');
  if (container && legend && container.contains(legend)) {
    container.after(legend);
  }

  // 2⃣ Barre d'infos — anecdotes
  const INFOS = [
    "💻 HTML a été inventé en 1991 par Tim Berners-Lee au CERN.",
    "🎨 Fusion 360 fusionne conception, simulation et usinage dans un seul outil cloud.",
    "🛠 Le moteur de rendu de Fusion 360 s’appuie sur Arnold, la même technologie utilisée dans les films de Pixar et Marvel.",
    "🎬 Premiere Pro a servi au montage du film Deadpool.",
    "💡 Le raccourci \\ de Premiere Pro permettant d’afficher toute la timeline a été ajouté à la demande d’un monteur de National Geographic.",
    "🧩 Blueprint dans Unreal Engine génère du code en C++ automatiquement.",
    "🐙 La mascotte de GitHub, Octocat, a été dessinée par l’artiste du logo Twitter.",
    "🤖 LM Studio fait tourner des IA localement sans connexion Internet.",
    "🌈 DaVinci Resolve traite les couleurs en 32 bits flottants pour une précision extrême.",
    "🌐 Dreamweaver a été créé par Macromedia en 1997 avant d’être racheté par Adobe.",
    "⌨ Le raccourci « \\ » de Premiere Pro permettant d’afficher toute la timeline a été ajouté à la demande d’un monteur de National Geographic.",
    "🌌 Les décors de The Mandalorian ont été animés grâce à Blueprint dans Unreal Engine.",
    "🎥 Netflix utilise Adobe Media Encoder pour garantir la compatibilité HDR de ses fichiers.",
    "🎥 DaVinci Resolve a servi à étalonner Oppenheimer, Dune 2 et Avatar 2.",
    "🌍 GitHub héberge plus de 420 millions de dépôts publics en 2025.",
    "💡 Adobe Dreamweaver reste l’un des rares éditeurs mêlant édition visuelle et code pur.",
    "😂 L’outil «Blueprint» de Unreal permet à des non-programmeurs de créer des jeux entiers sans écrire une ligne de code — ce qui a surpris des développeurs “pur C++”",
    "   Le premier site web est : http://info.cern.ch",
    " Les créateurs ont vendu GitHub à Microsoft pour… 7,5 milliards $",
    "Le mot “Dream Weaver” (tisseur de rêves) apparaît dans une chanson des années 70 ; les fondateurs l’ont repris pour évoquer la “création de sites rêvés”",
    "😂 Le logiciel a été lancé initialement sous le nom de ReelTime chez SuperMac Technology, pour la carte de capture Video Spigot, avant d’être acquis par Adobe Systems et rebaptisé « Premiere »",
  ];

  // Mélange aléatoire à chaque chargement
  INFOS.sort(() => Math.random() - 0.5);

  // Sélection de la barre d'infos
  const bar = document.getElementById('infoBar');
  if (!bar) return;

  // Gestion de l'affichage successif
  let i = -1;
  const showNext = () => {
    i = (i + 1) % INFOS.length;
    bar.classList.remove('show');
    setTimeout(() => {
      bar.textContent = INFOS[i];
      bar.classList.add('show');
    }, 200);
  };

  // Premier affichage + changement automatique
  showNext();
  setInterval(showNext, 10000); // 10 secondes (valeur que tu avais)
});


// ================== 6) Mini-éditeur HTML (Editeur-HTML) ==================

// ⚙ SCRIPT JAVASCRIPT
// - gère le projet pré-rempli
// - la sauvegarde localStorage
// - l'exécution du code dans l'iframe
// - le téléchargement en .html

// 🔹 Modèle HTML pré-rempli pour débutant
const defaultProject = `<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="UTF-8">
    <title>Projet HTML débutant</title>
    <style>
      body {
        font-family: Arial, sans-serif;
        background: #f9fafb;
        color: #111827;
        padding: 1.5rem;
      }
      h1 {
        color: #2563eb;
      }
      p {
        line-height: 1.6;
      }
      .encadre {
        border: 1px solid #d1d5db;
        border-radius: 8px;
        padding: 1rem;
        margin-top: 1rem;
        background: #ffffff;
      }
    </style>
  </head>
  <body>
    <h1>Bienvenue sur votre premier projet HTML&nbsp;!</h1>
    <p>
      Ce modèle est un exemple de page simple. Vous pouvez modifier le texte,
      les couleurs, ajouter des images, des listes, et bien plus encore.
    </p>
    <div class="encadre">
      <h2>Section de démonstration</h2>
      <p>
        Essayez de changer ce paragraphe, d'ajouter un autre titre ou de créer une
        liste&nbsp;:
      </p>
      <ul>
        <li>Découvrir les balises de base</li>
        <li>Modifier le texte et le style</li>
        <li>Enregistrer la page sur l’ordinateur</li>
      </ul>
    </div>
  </body>
</html>`;

const STORAGE_KEY = 'mini-editeur-html-projet';
const textarea = document.getElementById('codeHTML');
const iframe = document.getElementById('preview');

// 🟡 Au chargement de la page :
// - si un projet est déjà sauvegardé, on le charge
// - sinon, on met le modèle par défaut
(function initEditor() {
  if (!textarea || !iframe) return; // sécurité au cas où la section n’est pas sur la page
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    textarea.value = saved;
  } else {
    textarea.value = defaultProject;
  }
  // On exécute une première fois pour voir un résultat dès l'arrivée
  executer();
})();

// 💾 Sauvegarde automatique dans localStorage à chaque modification
if (textarea) {
  textarea.addEventListener('input', () => {
    localStorage.setItem(STORAGE_KEY, textarea.value);
  });
}

// ⚙ Fonction : exécuter le code dans l'iframe
function executer() {
  if (!iframe) return;
  const code = textarea.value;
  const doc = iframe.contentWindow.document;
  doc.open();
  doc.write(code);
  doc.close();
}

// ⚙ Fonction : télécharger le code au format .html
function telecharger() {
  if (!textarea) return;
  const code = textarea.value;
  const blob = new Blob([code], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'projet-debutant.html';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// ⚙ Fonction : réinitialiser l'éditeur avec le modèle par défaut
function reinitialiser() {
  if (!textarea) return;
  if (!confirm('Réinitialiser le projet et remplacer le code actuel ?')) return;
  textarea.value = defaultProject;
  localStorage.setItem(STORAGE_KEY, defaultProject);
  executer();
}
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/Pas-Peur-du-Pro/service-worker.js')
      .catch(err => {
        console.error('Service worker registration failed:', err);
      });
  });
}
// ===== Instagram Logo Link (JS) =====
// Optionnel : si tu veux définir l’URL en JS (plutôt que dans le HTML).
// Dans ce cas, mets href="#" dans le HTML.

const instagramProfileUrl = "https://www.instagram.com/paspeurdupro?igsh=NjB4dzFjcm9jeWU1&utm_source=qr";

const igLink = document.querySelector(".ig-link");
if (igLink) {
  igLink.href = instagramProfileUrl;
  igLink.addEventListener("click", (e) => {
    // ouvre dans un nouvel onglet (déjà géré par target="_blank", mais gardé si tu veux forcer)
    // window.open(instagramProfileUrl, "_blank", "noopener,noreferrer");
  });
}
document.addEventListener("DOMContentLoaded", () => {

  const cpuSelect = document.getElementById("cpu");
  const gpuSelect = document.getElementById("gpu");
  const analyzeBtn = document.getElementById("analyzeBtn");
  const resetBtn = document.getElementById("resetBtn");
  const ramSelect = document.getElementById("ram");
  const storageSelect = document.getElementById("storage");
  const results = document.getElementById("results");
  const statusBox = document.getElementById("statusBox");

  if (!cpuSelect || !gpuSelect) return;

  /* ================= CPU ================= */

 const CPU_LIST = [

  // Intel Celeron / Pentium (très bas de gamme)
  { id:"celeron_g5900", label:"Intel Celeron G5900", score:20 },
  { id:"pentium_gold_g7400", label:"Intel Pentium Gold G7400", score:30 },

  // Intel Core i3
  { id:"i3_10100", label:"Intel i3-10100", score:55 },
  { id:"i3_12100", label:"Intel i3-12100", score:68 },
  { id:"i3_13100", label:"Intel i3-13100", score:72 },

  // Intel Core i5
  { id:"i5_10400", label:"Intel i5-10400", score:66 },
  { id:"i5_11400", label:"Intel i5-11400", score:75 },
  { id:"i5_12400", label:"Intel i5-12400", score:88 },
  { id:"i5_13400", label:"Intel i5-13400", score:100 },
  { id:"i5_14600k", label:"Intel i5-14600K", score:112 },

  // Intel Core i7
  { id:"i7_10700", label:"Intel i7-10700", score:88 },
  { id:"i7_12700k", label:"Intel i7-12700K", score:115 },
  { id:"i7_13700", label:"Intel i7-13700", score:130 },
  { id:"i7_14700k", label:"Intel i7-14700K", score:145 },

  // Intel Core i9
  { id:"i9_10900k", label:"Intel i9-10900K", score:110 },
  { id:"i9_12900k", label:"Intel i9-12900K", score:140 },
  { id:"i9_13900k", label:"Intel i9-13900K", score:155 },
  { id:"i9_14900k", label:"Intel i9-14900K", score:172 },

  // AMD Ryzen 3
  { id:"r3_3100", label:"Ryzen 3 3100", score:58 },
  { id:"r3_4100", label:"Ryzen 3 4100", score:62 },

  // AMD Ryzen 5
  { id:"r5_3600", label:"Ryzen 5 3600", score:82 },
  { id:"r5_5600x", label:"Ryzen 5 5600X", score:95 },
  { id:"r5_7600x", label:"Ryzen 5 7600X", score:108 },

  // AMD Ryzen 7
  { id:"r7_3700x", label:"Ryzen 7 3700X", score:98 },
  { id:"r7_5800x", label:"Ryzen 7 5800X", score:112 },
  { id:"r7_7700x", label:"Ryzen 7 7700X", score:128 },
  { id:"r7_7800x3d", label:"Ryzen 7 7800X3D", score:140 },

  // AMD Ryzen 9
  { id:"r9_3900x", label:"Ryzen 9 3900X", score:115 },
  { id:"r9_5900x", label:"Ryzen 9 5900X", score:145 },
  { id:"r9_7950x", label:"Ryzen 9 7950X", score:168 },

  // AMD Threadripper
  { id:"tr_3960x", label:"Threadripper 3960X", score:185 },
  { id:"tr_5975wx", label:"Threadripper PRO 5975WX", score:210 },
  { id:"tr_7995wx", label:"Threadripper PRO 7995WX", score:240 },

  // Apple Silicon (estimation basée sur points Cinebench ~7500 M1 → ~9000+ pour M2+ etc.) :contentReference[oaicite:4]{index=4}
  { id:"m1", label:"Apple M1", score:72 },
  { id:"m1_pro", label:"Apple M1 Pro", score:95 },
  { id:"m1_max", label:"Apple M1 Max", score:108 },
  { id:"m1_ultra", label:"Apple M1 Ultra", score:128 },

  { id:"m2", label:"Apple M2", score:80 },
  { id:"m2_pro", label:"Apple M2 Pro", score:100 },
  { id:"m2_max", label:"Apple M2 Max", score:115 },
  { id:"m2_ultra", label:"Apple M2 Ultra", score:135 },

  { id:"m3", label:"Apple M3", score:92 },
  { id:"m3_pro", label:"Apple M3 Pro", score:118 },
  { id:"m3_max", label:"Apple M3 Max", score:135 }

];


  /* ================= GPU ================= */

  const GPU_LIST = [
  // ===== Intégrés =====
  { id:"igpu", label:"GPU intégré (Intel/AMD) ~1 Go", score:25, vram:1 },
  { id:"applegpu", label:"Apple GPU (M1/M2/M3) (mémoire unifiée ~4 Go)", score:55, vram:4 },

  // ===== NVIDIA GTX (anciens mais courants) =====
  { id:"gtx1050_2", label:"NVIDIA GTX 1050 (2 Go)", score:35, vram:2 },
  { id:"gtx1050ti_4", label:"NVIDIA GTX 1050 Ti (4 Go)", score:38, vram:4 },
  { id:"gtx1060_6", label:"NVIDIA GTX 1060 (6 Go)", score:45, vram:6 },
  { id:"gtx1070_8", label:"NVIDIA GTX 1070 (8 Go)", score:58, vram:8 },
  { id:"gtx1080_8", label:"NVIDIA GTX 1080 (8 Go)", score:62, vram:8 },
  { id:"gtx1650_4", label:"NVIDIA GTX 1650 (4 Go)", score:44, vram:4 },
  { id:"gtx1660_6", label:"NVIDIA GTX 1660 (6 Go)", score:52, vram:6 },
  { id:"gtx1660s_6", label:"NVIDIA GTX 1660 SUPER (6 Go)", score:56, vram:6 },

  // ===== NVIDIA RTX 20 =====
  { id:"rtx2060_6", label:"NVIDIA RTX 2060 (6 Go)", score:60, vram:6 },
  { id:"rtx2070_8", label:"NVIDIA RTX 2070 (8 Go)", score:66, vram:8 },
  { id:"rtx2080_8", label:"NVIDIA RTX 2080 (8 Go)", score:72, vram:8 },
  { id:"rtx2080ti_11", label:"NVIDIA RTX 2080 Ti (11 Go)", score:78, vram:11 },

  // ===== NVIDIA RTX 30 =====
  { id:"rtx3050_8", label:"NVIDIA RTX 3050 (8 Go)", score:62, vram:8 },
  { id:"rtx3060_12", label:"NVIDIA RTX 3060 (12 Go)", score:70, vram:12 },
  { id:"rtx3060ti_8", label:"NVIDIA RTX 3060 Ti (8 Go)", score:76, vram:8 },
  { id:"rtx3070_8", label:"NVIDIA RTX 3070 (8 Go)", score:82, vram:8 },
  { id:"rtx3080_10", label:"NVIDIA RTX 3080 (10 Go)", score:88, vram:10 },
  { id:"rtx3090_24", label:"NVIDIA RTX 3090 (24 Go)", score:94, vram:24 },

  // ===== NVIDIA RTX 40 =====
  { id:"rtx4060_8", label:"NVIDIA RTX 4060 (8 Go)", score:76, vram:8 },
  { id:"rtx4060ti_16", label:"NVIDIA RTX 4060 Ti (16 Go)", score:82, vram:16 },
  { id:"rtx4070_12", label:"NVIDIA RTX 4070 (12 Go)", score:86, vram:12 },
  { id:"rtx4070ti_12", label:"NVIDIA RTX 4070 Ti (12 Go)", score:90, vram:12 },
  { id:"rtx4080_16", label:"NVIDIA RTX 4080 (16 Go)", score:96, vram:16 },
  { id:"rtx4090_24", label:"NVIDIA RTX 4090 (24 Go)", score:99, vram:24 },

  // ===== NVIDIA Pro (Quadro / RTX A / Workstation) =====
  { id:"quadro_p2000_5", label:"NVIDIA Quadro P2000 (5 Go) [Pro]", score:45, vram:5 },
  { id:"quadro_rtx4000_8", label:"NVIDIA Quadro RTX 4000 (8 Go) [Pro]", score:70, vram:8 },
  { id:"quadro_rtx5000_16", label:"NVIDIA Quadro RTX 5000 (16 Go) [Pro]", score:82, vram:16 },
  { id:"rtx_a2000_6", label:"NVIDIA RTX A2000 (6 Go) [Pro]", score:66, vram:6 },
  { id:"rtx_a2000_12", label:"NVIDIA RTX A2000 (12 Go) [Pro]", score:70, vram:12 },
  { id:"rtx_a4000_16", label:"NVIDIA RTX A4000 (16 Go) [Pro]", score:88, vram:16 },
  { id:"rtx_a5000_24", label:"NVIDIA RTX A5000 (24 Go) [Pro]", score:94, vram:24 },
  { id:"rtx_a6000_48", label:"NVIDIA RTX A6000 (48 Go) [Pro]", score:98, vram:48 },

  // ===== AMD Radeon RX =====
  { id:"rx570_4", label:"AMD RX 570 (4 Go)", score:42, vram:4 },
  { id:"rx580_8", label:"AMD RX 580 (8 Go)", score:46, vram:8 },
  { id:"rx5500xt_8", label:"AMD RX 5500 XT (8 Go)", score:56, vram:8 },
  { id:"rx5600xt_6", label:"AMD RX 5600 XT (6 Go)", score:60, vram:6 },
  { id:"rx6600_8", label:"AMD RX 6600 (8 Go)", score:66, vram:8 },
  { id:"rx6650xt_8", label:"AMD RX 6650 XT (8 Go)", score:70, vram:8 },
  { id:"rx6700xt_12", label:"AMD RX 6700 XT (12 Go)", score:78, vram:12 },
  { id:"rx6800_16", label:"AMD RX 6800 (16 Go)", score:84, vram:16 },
  { id:"rx6800xt_16", label:"AMD RX 6800 XT (16 Go)", score:88, vram:16 },
  { id:"rx6900xt_16", label:"AMD RX 6900 XT (16 Go)", score:92, vram:16 },
  { id:"rx7600_8", label:"AMD RX 7600 (8 Go)", score:74, vram:8 },
  { id:"rx7700xt_12", label:"AMD RX 7700 XT (12 Go)", score:82, vram:12 },
  { id:"rx7800xt_16", label:"AMD RX 7800 XT (16 Go)", score:90, vram:16 },
  { id:"rx7900xt_20", label:"AMD RX 7900 XT (20 Go)", score:94, vram:20 },
  { id:"rx7900xtx_24", label:"AMD RX 7900 XTX (24 Go)", score:97, vram:24 },

  // ===== AMD Pro (Radeon Pro) =====
  { id:"radeon_pro_w5500_8", label:"AMD Radeon Pro W5500 (8 Go) [Pro]", score:60, vram:8 },
  { id:"radeon_pro_w6600_8", label:"AMD Radeon Pro W6600 (8 Go) [Pro]", score:74, vram:8 },
  { id:"radeon_pro_w6800_32", label:"AMD Radeon Pro W6800 (32 Go) [Pro]", score:90, vram:32 }
];



  /* ================= LOGICIELS ================= */

  const SOFTWARE = [
    { name:"Premiere Pro", min:{cpu:55,gpu:45,ram:16,vram:4}, rec:{cpu:80,gpu:70,ram:32,vram:8} },
    { name:"After Effects", min:{cpu:60,gpu:45,ram:16,vram:4}, rec:{cpu:85,gpu:70,ram:32,vram:8} },
    { name:"DaVinci Resolve", min:{cpu:60,gpu:55,ram:16,vram:4}, rec:{cpu:85,gpu:80,ram:32,vram:8} },
    { name:"Unreal Engine 5", min:{cpu:65,gpu:60,ram:16,vram:6}, rec:{cpu:85,gpu:75,ram:32,vram:8} },
    { name:"Blender", min:{cpu:45,gpu:25,ram:8,vram:2}, rec:{cpu:75,gpu:60,ram:16,vram:6} },
    { name:"Fusion 360", min:{cpu:45,gpu:25,ram:8,vram:1}, rec:{cpu:70,gpu:40,ram:16,vram:2} },
    { name:"Photoshop", min:{cpu:45,gpu:25,ram:8,vram:2}, rec:{cpu:65,gpu:45,ram:16,vram:4} },
    { name:"Unity", min:{cpu:45,gpu:25,ram:8,vram:2}, rec:{cpu:70,gpu:55,ram:16,vram:4} },
    { name:"Media Encoder", min:{cpu:55,gpu:45,ram:16,vram:4}, rec:{cpu:80,gpu:70,ram:32,vram:8} },
    { name:"Dreamweaver", min:{cpu:25,gpu:10,ram:4,vram:0}, rec:{cpu:40,gpu:15,ram:8,vram:0} },
    { name:"LM Studio", min:{cpu:50,gpu:40,ram:16,vram:6}, rec:{cpu:75,gpu:75,ram:32,vram:12} }
  ];

  /* ================= REMPLISSAGE ================= */

  CPU_LIST.forEach(cpu => {
    const option = document.createElement("option");
    option.value = cpu.id;
    option.textContent = cpu.label;
    cpuSelect.appendChild(option);
  });

  GPU_LIST.forEach(gpu => {
    const option = document.createElement("option");
    option.value = gpu.id;
    option.textContent = gpu.label;
    gpuSelect.appendChild(option);
  });

  /* ================= ANALYSE ================= */

  analyzeBtn.addEventListener("click", () => {

    const cpu = CPU_LIST.find(c => c.id === cpuSelect.value);
    const gpu = GPU_LIST.find(g => g.id === gpuSelect.value);
    const ram = Number(ramSelect.value);

    results.innerHTML = SOFTWARE.map(sw => {

      let verdict = "❌ Non recommandé";
      let badge = "bad";

      const meetsMin =
        cpu.score >= sw.min.cpu &&
        gpu.score >= sw.min.gpu &&
        ram >= sw.min.ram &&
        gpu.vram >= sw.min.vram;

      const meetsRec =
        cpu.score >= sw.rec.cpu &&
        gpu.score >= sw.rec.gpu &&
        ram >= sw.rec.ram &&
        gpu.vram >= sw.rec.vram;

      if (meetsRec) {
        verdict = "✅ OK";
        badge = "ok";
      } else if (meetsMin) {
        verdict = "⚠️ Limite";
        badge = "warn";
      }

      return `
        <div class="result-card">
          <div class="result-title">
            <strong>${sw.name}</strong>
            <span class="badge ${badge}">${verdict}</span>
          </div>
        </div>
      `;
    }).join("");

    statusBox.classList.remove("hidden");
    statusBox.textContent = "Analyse terminée.";
  });

});

// ======================================================
// PASPEURDUPRO — MISE À JOUR ANNIVERSAIRE
// ======================================================

;(() => {

function initPasPeur() {

    const root = document.getElementById("pp-anniversaire");

    if (!root || root.dataset.ready) return;
    root.dataset.ready = "1";

    // ==================================================
    // SUPPRESSION DE L'ANCIEN ASSISTANT MISTRAL
    // ==================================================

    document.querySelectorAll("button[onclick]").forEach(b => {
        if ((b.getAttribute("onclick") || "").includes("Inteligence_Artificiel")) {
            b.remove();
        }
    });

    document.getElementById("Inteligence_Artificiel")?.remove();

    document.querySelectorAll("p").forEach(p => {
        if (p.textContent.trim() === "Mistral AI est disponible gratuitement sur PasPeurduPro.") {
            p.remove();
        }
    });

    const menu = document.querySelector(".button-container");
    const sections = root.querySelectorAll(".pp-section");
    const hero = root.querySelector(".hero");
    if (hero) hero.id = "pp-home";
    const categories = [
        ["pp-ia", "IA locale", "purple"],
        ["pp-config", "PasPeur Config", "blue"],
        ["pp-tools", "PasPeur Toolbox", "teal"],
        ["pp-academy", "PasPeur Academy", "green"],
        ["pp-compare", "Comparateur de logiciels", "orange"],
        ["pp-repair", "PasPeur Repair", "red"],
        ["pp-lab", "PasPeur Lab", "dark"],
        ["pp-home", "Recherche globale", "blue"]
    ];
    root.hidden = true;
    const legend = document.querySelector(".legend-aide");
    if (legend) legend.after(root);
    else if (menu) menu.after(root);
    function openPasPeurSection(id) {
        const target = document.getElementById(id);
        if (!target || !root.contains(target)) return;
        document.querySelectorAll(".content").forEach(p => p.classList.remove("active"));
        sections.forEach(p => p.classList.toggle("active", p === target));
        root.hidden = false;
        menu?.querySelectorAll("[data-pp-target]").forEach(b => {
            b.classList.toggle("pp-menu-active", b.dataset.ppTarget === id);
        });
        root.scrollIntoView({behavior: "smooth", block: "start"});
    }
    if (menu) {
        menu.querySelector('[onclick="showContent(\'setup\')"]')?.remove();
        categories.forEach(([id, label, color]) => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "round-button " + color;
            button.textContent = label;
            button.dataset.ppTarget = id;
            button.addEventListener("click", () => openPasPeurSection(id));
            menu.append(button);
        });
    }
    root.addEventListener("click", event => {
        const link = event.target.closest('a[href^="#pp-"]');
        if (!link) return;
        event.preventDefault();
        openPasPeurSection(link.getAttribute("href").slice(1));
    });

    // ==================================================
    // SOURCES MATÉRIELLES
    // ==================================================

    const sources = {
        nvidia: "https://www.nvidia.com/en-us/geforce/graphics-cards/",
        amd: "https://www.amd.com/en/products/specifications/graphics.html",
        intel: "https://ark.intel.com/",
        amdCPU: "https://www.amd.com/en/products/specifications/processors.html",
        apple: "https://support.apple.com/specs"
    };

    // ==================================================
    // LOGICIELS D'INTELLIGENCE ARTIFICIELLE
    // ==================================================

    const apps = [
        ["LM Studio", "Assistant conversationnel local, GGUF et MLX", "https://lmstudio.ai/docs/app"],
        ["ComfyUI", "Génération d'images, de vidéos et d'audio", "https://docs.comfy.org/"],
        ["Stability Matrix", "Installation et gestion des modèles IA", "https://github.com/LykosAI/StabilityMatrix"],
        ["Ollama", "Exécution locale de modèles de langage", "https://ollama.com/"],
        ["Pinokio", "Installation d'applications IA", "https://pinokio.co/"],
        ["Open WebUI", "Interface conversationnelle", "https://docs.openwebui.com/"],
        ["Whisper", "Transcription audio", "https://github.com/openai/whisper"]
    ];

    // ==================================================
    // MODÈLES IA
    // ==================================================

    const models = [
        ["Qwen3 8B", "Texte", "LM Studio / Ollama", "https://huggingface.co/Qwen/Qwen3-8B"],
        ["Gemma 3 4B", "Texte / vision", "LM Studio", "https://huggingface.co/google/gemma-3-4b-it"],
        ["DeepSeek R1 Distill Qwen 7B", "Raisonnement", "LM Studio", "https://huggingface.co/deepseek-ai/DeepSeek-R1-Distill-Qwen-7B"],
        ["Qwen2.5 Coder 7B", "Code", "LM Studio", "https://huggingface.co/Qwen/Qwen2.5-Coder-7B-Instruct"],
        ["SDXL Base 1.0", "Image", "ComfyUI", "https://huggingface.co/stabilityai/stable-diffusion-xl-base-1.0"],
        ["FLUX.1 Schnell", "Image", "ComfyUI", "https://huggingface.co/black-forest-labs/FLUX.1-schnell"],
        ["Wan 2.1 T2V 1.3B", "Vidéo", "ComfyUI", "https://huggingface.co/Wan-AI/Wan2.1-T2V-1.3B"],
        ["LTX Video", "Vidéo", "ComfyUI", "https://huggingface.co/Lightricks/LTX-Video"],
        ["ACE-Step V1", "Musique", "ComfyUI / moteur dédié", "https://huggingface.co/ACE-Step/ACE-Step-v1-3.5B"],
        ["Whisper Small", "Transcription", "Whisper", "https://huggingface.co/openai/whisper-small"]
    ];

    // ==================================================
    // BASE DE DONNÉES PROCESSEURS
    // Nom, cœurs, threads, AVX2, source
    // ==================================================

    const cpus = [

        ["Intel Core i5-2500K", 4, 4, false, sources.intel],
        ["Intel Core i7-4790K", 4, 8, true, sources.intel],
        ["Intel Core i5-6600K", 4, 4, true, sources.intel],
        ["Intel Core i7-7700K", 4, 8, true, sources.intel],
        ["Intel Core i5-8400", 6, 6, true, sources.intel],
        ["Intel Core i7-8700K", 6, 12, true, sources.intel],
        ["Intel Core i9-9900K", 8, 16, true, sources.intel],
        ["Intel Core i5-10400F", 6, 12, true, sources.intel],
        ["Intel Core i5-12400F", 6, 12, true, sources.intel],
        ["Intel Core i5-13600K", 14, 20, true, sources.intel],
        ["Intel Core i7-14700K", 20, 28, true, sources.intel],

        ["AMD Ryzen 5 1600", 6, 12, true, sources.amdCPU],
        ["AMD Ryzen 5 3600", 6, 12, true, sources.amdCPU],
        ["AMD Ryzen 5 5600X", 6, 12, true, sources.amdCPU],
        ["AMD Ryzen 7 5800X3D", 8, 16, true, sources.amdCPU],
        ["AMD Ryzen 5 7500F", 6, 12, true, sources.amdCPU],
        ["AMD Ryzen 7 7700X", 8, 16, true, sources.amdCPU],
        ["AMD Ryzen 7 9700X", 8, 16, true, sources.amdCPU],
        ["AMD Ryzen 9 9950X", 16, 32, true, sources.amdCPU],

        ["Apple M1", 8, null, null, sources.apple],
        ["Apple M2", 8, null, null, sources.apple],
        ["Apple M4 (10 cœurs)", 10, null, null, sources.apple],

        ["Autre / inconnu", null, null, null, null]
    ];

    // ==================================================
    // BASE DE DONNÉES CARTES GRAPHIQUES
    // Nom, VRAM dédiée, source
    // ==================================================

    const gpus = [

        ["Nvidia GTX 960 2 Go", 2, sources.nvidia],
        ["Nvidia GTX 960 4 Go", 4, sources.nvidia],
        ["Nvidia GTX 1050 Ti", 4, sources.nvidia],
        ["Nvidia GTX 1060 3 Go", 3, sources.nvidia],
        ["Nvidia GTX 1060 6 Go", 6, sources.nvidia],
        ["Nvidia GTX 1070", 8, sources.nvidia],
        ["Nvidia GTX 1080", 8, sources.nvidia],
        ["Nvidia GTX 1080 Ti", 11, sources.nvidia],
        ["Nvidia GTX 1650", 4, sources.nvidia],
        ["Nvidia GTX 1660 Super", 6, sources.nvidia],

        ["Nvidia RTX 2060 6 Go", 6, sources.nvidia],
        ["Nvidia RTX 2070", 8, sources.nvidia],
        ["Nvidia RTX 2080 Ti", 11, sources.nvidia],

        ["Nvidia RTX 3060 8 Go", 8, sources.nvidia],
        ["Nvidia RTX 3060 12 Go", 12, sources.nvidia],
        ["Nvidia RTX 3070", 8, sources.nvidia],
        ["Nvidia RTX 3080 10 Go", 10, sources.nvidia],
        ["Nvidia RTX 3090", 24, sources.nvidia],

        ["Nvidia RTX 4060", 8, sources.nvidia],
        ["Nvidia RTX 4060 Ti 16 Go", 16, sources.nvidia],
        ["Nvidia RTX 4070", 12, sources.nvidia],
        ["Nvidia RTX 4080", 16, sources.nvidia],
        ["Nvidia RTX 4090", 24, sources.nvidia],

        ["Nvidia RTX 5070", 12, sources.nvidia],
        ["Nvidia RTX 5080", 16, sources.nvidia],
        ["Nvidia RTX 5090", 32, sources.nvidia],

        ["AMD RX 580 8 Go", 8, sources.amd],
        ["AMD RX 5500 XT 4 Go", 4, sources.amd],
        ["AMD RX 6600", 8, sources.amd],
        ["AMD RX 6700 XT", 12, sources.amd],
        ["AMD RX 6800 XT", 16, sources.amd],
        ["AMD RX 7600", 8, sources.amd],
        ["AMD RX 7800 XT", 16, sources.amd],
        ["AMD RX 7900 XTX", 24, sources.amd],
        ["AMD RX 9070 XT", 16, sources.amd],

        ["Intel Arc A750", 8, sources.intel],
        ["Intel Arc B580", 12, sources.intel],

        ["Apple GPU intégré", null, sources.apple],
        ["Autre / inconnu", null, null]
    ];

    // ==================================================
    // BASE DE DONNÉES LOGICIELS
    // ==================================================

    const software = [

        {
            name: "LM Studio",
            type: "IA texte",
            os: ["Windows", "macOS", "Linux"],
            lic: "Propriétaire",
            free: "Oui",
            src: "https://lmstudio.ai/docs/app/system-requirements",
            note: "16 Go de RAM recommandés. Vérifier le runtime, l'architecture et AVX2 sur x64."
        },

        {
            name: "Premiere 25.x",
            type: "Montage vidéo",
            os: ["Windows", "macOS"],
            lic: "Propriétaire",
            free: "Non",
            src: "https://helpx.adobe.com/premiere/desktop/get-started/technical-requirements/adobe-premiere-25x-technical-requirements.html",
            note: "Version 25.x : 8 Go de RAM et 2 Go de VRAM minimum sous Windows. Autres exigences à vérifier."
        },

        {
            name: "DaVinci Resolve",
            type: "Montage vidéo",
            os: ["Windows", "macOS", "Linux"],
            lic: "Propriétaire",
            free: "Édition gratuite disponible",
            src: "https://www.blackmagicdesign.com/products/davinciresolve",
            note: "Consulter les exigences officielles de la version installée."
        },

        {
            name: "Kdenlive",
            type: "Montage vidéo",
            os: ["Windows", "macOS", "Linux"],
            lic: "GPL",
            free: "Oui",
            src: "https://kdenlive.org/",
            note: "Les performances dépendent de la résolution et des codecs."
        },

        {
            name: "Blender",
            type: "Modélisation 3D",
            os: ["Windows", "macOS", "Linux"],
            lic: "GPL",
            free: "Oui",
            src: "https://www.blender.org/download/requirements/",
            note: "Vérifier la version, les pilotes et les API graphiques."
        },

        {
            name: "ComfyUI",
            type: "IA multimédia",
            os: ["Windows", "macOS", "Linux"],
            lic: "GPL",
            free: "Oui",
            src: "https://docs.comfy.org/installation/system_requirements",
            note: "Les besoins dépendent du modèle, du backend et du workflow."
        },

        {
            name: "Fusion",
            type: "CAO",
            os: ["Windows", "macOS"],
            lic: "Propriétaire",
            free: "Sous conditions",
            src: "https://www.autodesk.com/products/fusion-360/overview",
            note: "Consulter les exigences et conditions Autodesk."
        },

        {
            name: "Unreal Engine",
            type: "Développement 3D",
            os: ["Windows", "macOS", "Linux"],
            lic: "Propriétaire",
            free: "Sous conditions",
            src: "https://dev.epicgames.com/documentation/en-us/unreal-engine/hardware-and-software-specifications-for-unreal-engine",
            note: "Les exigences varient selon le système et les fonctionnalités."
        }
    ];

    // ==================================================
    // FONCTIONS UTILITAIRES
    // ==================================================

    const $ = id => document.getElementById("pp-" + id);

    function el(tag, text, cls) {
        const node = document.createElement(tag);

        if (text != null) node.textContent = text;
        if (cls) node.className = cls;

        return node;
    }

    function link(url, label = "Source officielle") {
        const a = el("a", label);
        a.href = url;
        a.rel = "noopener";
        return a;
    }

    function card(title, ...children) {
        const c = el("article", null, "card");

        c.append(
            el("h3", title),
            ...children.map(x =>
                typeof x === "string" ? el("p", x) : x
            )
        );

        return c;
    }

    function fill(id, items) {
        $(id)?.replaceChildren(...items);
    }

    function options(id, items) {

        if (!$(id)) return;

        $(id).replaceChildren(
            ...items.map(([value, text]) => {

                const o = el("option", text);
                o.value = value;
                return o;

            })
        );
    }

    function store(key, value) {
        try {
            localStorage.setItem("pp2-" + key, JSON.stringify(value));
        } catch {}
    }

    function load(key, fallback) {
        try {
            return JSON.parse(localStorage.getItem("pp2-" + key)) ?? fallback;
        } catch {
            return fallback;
        }
    }

    // ==================================================
    // AFFICHAGE DES LOGICIELS IA
    // ==================================================

    fill("apps", apps.map(([name, description, url]) =>
        card(name, description, link(url))
    ));

    options("modelFilter", [
        ["", "Tous"],
        ...[...new Set(models.map(m => m[1]))].map(x => [x, x])
    ]);

    function showModels() {

        const filter = $("modelFilter").value;

        fill("models", models
            .filter(m => !filter || m[1] === filter)
            .map(([name, type, app, url]) =>
                card(
                    name,
                    type,
                    app,
                    "Consulter la fiche officielle pour les fichiers, la licence et les prérequis.",
                    link(url, "Consulter le modèle")
                )
            )
        );
    }

    $("modelFilter").onchange = showModels;

    showModels();

    // ==================================================
    // PASPEUR CONFIG
    // ==================================================

    options("cpu", cpus.map((x, i) => [i, x[0]]));
    options("gpu", gpus.map((x, i) => [i, x[0]]));
    options("software", software.map((x, i) => [i, x.name]));

    const savedConfig = load("config", {});

    for (const key of ["cpu", "gpu", "ram", "os", "software"]) {

        if (savedConfig[key] != null && $(key)) {
            $(key).value = savedConfig[key];
        }

    }

    $("configForm").onsubmit = event => {

        event.preventDefault();

        const cpu = cpus[Number($("cpu").value)];
        const gpu = gpus[Number($("gpu").value)];
        const ram = Number($("ram").value);
        const os = $("os").value;
        const app = software[Number($("software").value)];

        if (!cpu || !gpu || !app) return;

        const results = [];

        results.push("Processeur : " + cpu[0]);
        results.push("Carte graphique : " + gpu[0]);
        results.push("Mémoire vive : " + ram + " Go");

        if (gpu[1] !== null) {
            results.push("Mémoire vidéo : " + gpu[1] + " Go");
        }

        if (app.os.includes(os)) {
            results.push("Système d'exploitation pris en charge.");
        } else {
            results.push("Système non listé par le logiciel.");
        }

        if (app.name === "LM Studio") {

            if (ram >= 16) {
                results.push("RAM : recommandation de 16 Go atteinte.");
            } else {
                results.push("RAM : inférieure aux 16 Go recommandés.");
            }

            if (cpu[3] === false) {
                results.push("Attention : processeur sans AVX2.");
            } else if (cpu[3] === true) {
                results.push("AVX2 disponible.");
            } else {
                results.push("Vérifier l'architecture et le runtime.");
            }
        }

        if (app.name === "Premiere 25.x" && os === "Windows") {

            results.push(
                ram >= 8
                ? "RAM : seuil de 8 Go atteint."
                : "RAM : seuil minimum non atteint."
            );

            if (gpu[1] !== null) {

                results.push(
                    gpu[1] >= 2
                    ? "VRAM : seuil de 2 Go atteint."
                    : "VRAM : seuil minimum non atteint."
                );

            }
        }

        results.push(app.note);

        results.push(
            "Analyse partielle : les pilotes, versions et autres exigences doivent être vérifiés. Aucun FPS estimé."
        );

        fill("configResult", [
            card(app.name, ...results, link(app.src))
        ]);

        store("config", Object.fromEntries(
            ["cpu", "gpu", "ram", "os", "software"].map(
                key => [key, $(key).value]
            )
        ));

    };

    // ==================================================
    // RECHERCHE MATÉRIELLE
    // ==================================================

    function showHardware() {

        const query = $("hardwareSearch").value.toLowerCase();

        const cpuCards = cpus
            .filter(c => c[0].toLowerCase().includes(query))
            .map(c => card(
                c[0],
                c[1] === null
                    ? "Données non disponibles"
                    : c[1] + " cœurs · " + (c[2] ?? "—") + " threads",
                c[3] === null
                    ? "AVX2 : non évalué"
                    : "AVX2 : " + (c[3] ? "Oui" : "Non"),
                c[4] ? link(c[4]) : "Source indisponible"
            ));

        const gpuCards = gpus
            .filter(g => g[0].toLowerCase().includes(query))
            .map(g => card(
                g[0],
                g[1] === null
                    ? "VRAM dédiée non renseignée"
                    : g[1] + " Go de VRAM",
                g[2] ? link(g[2]) : "Source indisponible"
            ));

        fill("hardware", [...cpuCards, ...gpuCards]);

    }

    $("hardwareSearch").oninput = showHardware;

    showHardware();

    // ==================================================
    // COMPARATEUR DE LOGICIELS
    // ==================================================

    const compareSelectors = [];

    for (let i = 0; i < 3; i++) {

        const label = el("label", "Logiciel " + (i + 1));
        const select = el("select");

        select.id = "pp-cmp" + i;

        label.append(select);

        compareSelectors.push(label);

    }

    fill("compareSelects", compareSelectors);

    for (let i = 0; i < 3; i++) {

        options("cmp" + i, software.map((s, j) => [j, s.name]));

        $("cmp" + i).value = [1, 2, 3][i];

        $("cmp" + i).onchange = compare;

    }

    function compare() {

        const selected = [0, 1, 2].map(
            i => software[Number($("cmp" + i).value)]
        );

        const table = el("table");

        const criteria = [
            ["Logiciel", "name"],
            ["Utilisation", "type"],
            ["Systèmes", "os"],
            ["Licence", "lic"],
            ["Gratuité", "free"],
            ["Prérequis", "note"],
            ["Documentation", "src"]
        ];

        for (const [label, key] of criteria) {

            const row = el("tr");

            row.append(el("th", label));

            for (const app of selected) {

                const cell = el("td");

                if (key === "src") {
                    cell.append(link(app.src));
                } else {
                    cell.textContent = Array.isArray(app[key])
                        ? app[key].join(", ")
                        : app[key];
                }

                row.append(cell);

            }

            table.append(row);

        }

        fill("comparison", [table]);

    }

    compare();

    // ==================================================
    // PASPEUR TOOLBOX
    // ==================================================

    const toolNames = [];

    function tool(name, description, build) {

        const c = card(name, description);
        const output = el("output");

        output.setAttribute("aria-live", "polite");

        const ui = {

            c,
            o: output,

            field(label, type = "text", value = "") {

                const l = el("label", label);

                const input = el(
                    type === "textarea" ? "textarea" : "input"
                );

                if (type !== "textarea") input.type = type;

                if (type !== "file") input.value = value;

                l.append(input);
                c.append(l);

                return input;

            },

            button(label, fn) {

                const b = el("button", label);

                b.onclick = async () => {

                    try {
                        await fn();
                    } catch (error) {
                        output.textContent = "Erreur : " + error.message;
                    }

                };

                c.append(b);

                return b;

            }

        };

        build(ui);

        c.append(output);

        $("toolGrid").append(c);

        toolNames.push(name);

    }

    function positive(...inputs) {

        const values = inputs.map(x => Number(x.value));

        if (values.some(x => !Number.isFinite(x) || x <= 0)) {
            throw Error("Saisir des valeurs positives.");
        }

        return values;

    }

    function download(blob, name) {

        const url = URL.createObjectURL(blob);
        const a = el("a");

        a.href = url;
        a.download = name;
        a.click();

        setTimeout(() => URL.revokeObjectURL(url), 3000);

    }

    // OUTIL 1 : STOCKAGE VIDÉO

    tool("Stockage vidéo", "Calculer la taille d'un fichier vidéo.", ({field, button, o}) => {

        const bitrate = field("Débit en Mb/s", "number", "100");
        const duration = field("Durée en minutes", "number", "60");

        button("Calculer", () => {

            const [b, d] = positive(bitrate, duration);

            o.textContent = (b * d * 60 / 8000).toFixed(2) + " Go";

        });

    });

    // OUTIL 2 : TEMPS DE TÉLÉCHARGEMENT

    tool("Temps de téléchargement", "Estimation théorique.", ({field, button, o}) => {

        const size = field("Taille en Go", "number", "10");
        const speed = field("Débit en Mb/s", "number", "100");

        button("Calculer", () => {

            const [s, b] = positive(size, speed);

            o.textContent = (s * 8000 / b / 60).toFixed(2) + " minutes";

        });

    });

    // OUTIL 3 : CONSOMMATION ÉLECTRIQUE

    tool("Consommation électrique", "Calculer le coût mensuel.", ({field, button, o}) => {

        const watts = field("Puissance en watts", "number", "200");
        const hours = field("Heures par jour", "number", "4");
        const price = field("Prix du kWh", "number", "0.25");

        button("Calculer", () => {

            const [w, h, p] = positive(watts, hours, price);

            if (h > 24) throw Error("Maximum 24 heures par jour.");

            const energy = w * h * 30 / 1000;

            o.textContent =
                energy.toFixed(2) + " kWh / mois — " +
                (energy * p).toFixed(2) + " €";

        });

    });

    // OUTIL 4 : COMPTEUR DE MOTS

    tool("Compteur de texte", "Compter les mots et caractères.", ({field, button, o}) => {

        const text = field("Votre texte", "textarea");

        button("Compter", () => {

            const words = text.value.trim()
                ? text.value.trim().split(/\s+/u).length
                : 0;

            o.textContent =
                words + " mots — " +
                [...text.value].length + " caractères";

        });

    });

    // OUTIL 5 : FORMATEUR JSON

    tool("Formateur JSON", "Vérifier et formater du JSON.", ({field, button, o}) => {

        const text = field("Code JSON", "textarea");

        button("Formater", () => {

            text.value = JSON.stringify(JSON.parse(text.value), null, 2);

            o.textContent = "JSON valide.";

        });

    });

    // OUTIL 6 : MOTS DE PASSE

    tool("Générateur de mots de passe", "Génération cryptographique locale.", ({field, button, o}) => {

        const length = field("Longueur", "number", "24");

        button("Générer", () => {

            const n = Number(length.value);

            if (!Number.isInteger(n) || n < 12 || n > 256) {
                throw Error("Choisir entre 12 et 256 caractères.");
            }

            const chars =
                "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";

            const random = crypto.getRandomValues(new Uint8Array(n));

            o.textContent = Array.from(
                random,
                x => chars[x & 63]
            ).join("");

        });

    });

    // OUTIL 7 : BASE64

    tool("Convertisseur Base64", "Encodage et décodage UTF-8.", ({field, button, o}) => {

        const text = field("Texte ou Base64", "textarea");

        button("Encoder", () => {

            const bytes = new TextEncoder().encode(text.value);

            o.textContent = btoa(
                Array.from(bytes, x => String.fromCharCode(x)).join("")
            );

        });

        button("Décoder", () => {

            const bytes = Uint8Array.from(
                atob(text.value),
                x => x.charCodeAt(0)
            );

            o.textContent = new TextDecoder("utf-8", {
                fatal: true
            }).decode(bytes);

        });

    });

    // OUTIL 8 : CONVERTISSEUR IMAGE

    tool("Convertisseur d'images", "PNG, JPEG et WebP.", ({field, button, c, o}) => {

        const file = field("Image", "file");

        file.accept = "image/*";

        const width = field("Largeur maximale", "number", "1920");
        const quality = field("Qualité (0 à 1)", "number", "0.85");

        quality.step = "0.05";

        const format = el("select");

        for (const type of ["png", "jpeg", "webp"]) {

            const opt = el("option", type.toUpperCase());

            opt.value = type;

            format.append(opt);

        }

        c.append(format);

        button("Convertir et télécharger", async () => {

            if (!file.files[0]) {
                throw Error("Sélectionner une image.");
            }

            const [maxWidth] = positive(width);

            const q = Number(quality.value);

            if (maxWidth > 8192 || q < 0 || q > 1 || !Number.isFinite(q)) {
                throw Error("Valeurs invalides.");
            }

            const image = await createImageBitmap(file.files[0]);
            const canvas = el("canvas");

            const ratio = Math.min(1, maxWidth / image.width);

            canvas.width = Math.max(1, Math.round(image.width * ratio));
            canvas.height = Math.max(1, Math.round(image.height * ratio));

            const context = canvas.getContext("2d");

            if (format.value === "jpeg") {

                context.fillStyle = "white";

                context.fillRect(0, 0, canvas.width, canvas.height);

            }

            context.drawImage(
                image,
                0,
                0,
                canvas.width,
                canvas.height
            );

            image.close();

            const mime = "image/" + format.value;

            const blob = await new Promise(resolve =>
                canvas.toBlob(resolve, mime, q)
            );

            if (!blob || blob.type !== mime) {
                throw Error("Format non pris en charge par le navigateur.");
            }

            download(blob, "image." + format.value);

            o.textContent =
                canvas.width + " × " + canvas.height +
                " — " + (blob.size / 1024).toFixed(1) + " Ko";

        });

    });

    // OUTIL 9 : RATIO VIDÉO

    tool("Calculateur de ratio", "Calculer une résolution proportionnelle.", ({field, button, o}) => {

        const ratioX = field("Ratio horizontal", "number", "16");
        const ratioY = field("Ratio vertical", "number", "9");
        const width = field("Largeur en pixels", "number", "1920");

        button("Calculer", () => {

            const [x, y, w] = positive(ratioX, ratioY, width);

            o.textContent = w + " × " + Math.round(w * y / x);

        });

    });

    // OUTIL 10 : COULEURS

    tool("Convertisseur HEX / RGB", "Obtenir le code d'une couleur.", ({field, button, o}) => {

        const color = field("Couleur", "color", "#3388ff");

        button("Convertir", () => {

            const hex = color.value;

            const rgb = [1, 3, 5].map(
                i => parseInt(hex.slice(i, i + 2), 16)
            );

            o.textContent = hex + " — rgb(" + rgb.join(", ") + ")";

        });

    });

    // OUTIL 11 : TEST CLAVIER

    tool("Test de clavier", "Vérifier les touches détectées.", ({field, o}) => {

        const input = field("Cliquez ici puis appuyez sur une touche");

        input.addEventListener("keydown", event => {

            o.textContent =
                "Touche : " + event.key +
                " — Code : " + event.code;

        });

    });

    // OUTIL 12 : TEST ÉCRAN

    tool("Test de pixels", "Détecter visuellement des pixels défectueux.", ({button, c}) => {

        const panel = el("div");

        panel.style.height = "120px";
        panel.style.backgroundColor = "white";

        c.append(panel);

        const colors = ["red", "green", "blue", "black", "white"];

        let index = 0;

        button("Changer la couleur", () => {

            panel.style.backgroundColor = colors[index++ % colors.length];

        });

        button("Plein écran", async () => {

            if (!panel.requestFullscreen) {
                throw Error("Plein écran indisponible.");
            }

            await panel.requestFullscreen();

        });

    });

    // OUTIL 13 : TEST MICROPHONE

    tool("Test microphone", "Test local sans enregistrement.", ({button, o}) => {

        let stream;
        let context;
        let animation;

        function stop() {

            if (animation) cancelAnimationFrame(animation);

            stream?.getTracks().forEach(track => track.stop());

            if (context && context.state !== "closed") {
                context.close();
            }

            stream = null;

            o.textContent = "Microphone arrêté.";

        }

        button("Démarrer le test", async () => {

            stop();

            if (!navigator.mediaDevices) {
                throw Error("Une connexion HTTPS est nécessaire.");
            }

            stream = await navigator.mediaDevices.getUserMedia({
                audio: true
            });

            const AudioContextClass =
                window.AudioContext || window.webkitAudioContext;

            context = new AudioContextClass();

            await context.resume();

            const source = context.createMediaStreamSource(stream);

            const analyser = context.createAnalyser();

            source.connect(analyser);

            const data = new Uint8Array(analyser.fftSize);

            function update() {

                analyser.getByteTimeDomainData(data);

                const rms = Math.sqrt(
                    data.reduce(
                        (sum, x) => sum + ((x - 128) / 128) ** 2,
                        0
                    ) / data.length
                );

                o.textContent =
                    "Niveau relatif : " + Math.round(rms * 100) + " %";

                animation = requestAnimationFrame(update);

            }

            update();

        });

        button("Arrêter", stop);

        window.addEventListener("pagehide", stop);

    });

    // OUTIL 14 : ÉDITEUR HTML

    tool("Éditeur HTML", "Créer et prévisualiser une page HTML.", ({field, button, c}) => {

        const code = field(
            "Code HTML",
            "textarea",
            "<h1>Bonjour PasPeurduPro !</h1>"
        );

        const iframe = el("iframe");

        iframe.setAttribute("sandbox", "");

        iframe.title = "Aperçu HTML";

        iframe.style.width = "100%";
        iframe.style.backgroundColor = "white";

        c.append(iframe);

        button("Prévisualiser", () => {

            iframe.srcdoc =
                '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; img-src data:">' +
                code.value;

        });

        button("Télécharger", () => {

            download(
                new Blob([code.value], {type: "text/html"}),
                "index.html"
            );

        });

    });

    // === CONVERSIONS ET DOCUMENTS ===
    const library = (url, globalName) => {
        if (window[globalName]) return Promise.resolve(window[globalName]);
        return new Promise((resolve, reject) => {
            const s = el('script'); s.src = url;
            s.onload = () => window[globalName] ? resolve(window[globalName]) : reject(Error('Bibliothèque indisponible.'));
            s.onerror = () => reject(Error('Bibliothèque inaccessible : vérifier la connexion.'));
            document.head.append(s);
        });
    };
    const pdfLib = () => library('https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js','PDFLib');
    const pdfFile = async (file, P) => {
        if (!file) throw Error('Sélectionnez un PDF.');
        return P.PDFDocument.load(await file.arrayBuffer());
    };
    const savePDF = async (doc, name) => download(new Blob([await doc.save()],{type:'application/pdf'}),name);
    tool('Fusionner des PDF','Assembler les PDF dans l’ordre de sélection.',({field,button,o})=>{
        const f=field('PDF','file'); f.accept='.pdf,application/pdf'; f.multiple=true;
        button('Fusionner',async()=>{if(f.files.length<2)throw Error('Choisissez au moins deux PDF.'); const P=await pdfLib(), out=await P.PDFDocument.create(); for(const file of f.files){const d=await pdfFile(file,P); for(const p of await out.copyPages(d,d.getPageIndices()))out.addPage(p);} await savePDF(out,'fusion.pdf'); o.textContent=out.getPageCount()+' pages.';});
    });
    tool('Extraire des pages PDF','Exemple : 1,3-5. Les pages sont numérotées à partir de 1.',({field,button,o})=>{
        const f=field('PDF','file'); f.accept='.pdf'; const range=field('Pages','text','1');
        button('Extraire',async()=>{const P=await pdfLib(), d=await pdfFile(f.files[0],P), out=await P.PDFDocument.create(), ids=[]; for(const part of range.value.split(',')){const m=part.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/); if(!m)throw Error('Liste de pages invalide.'); const a=+m[1],b=+(m[2]||m[1]); if(a<1||b<a||b>d.getPageCount())throw Error('Pages hors limites.'); for(let i=a;i<=b;i++)ids.push(i-1);} for(const p of await out.copyPages(d,ids))out.addPage(p); await savePDF(out,'extrait.pdf');o.textContent=ids.length+' pages.';});
    });
    tool('Séparer un PDF','Télécharger chaque page séparément (le navigateur peut demander une autorisation).',({field,button,o,c})=>{
        const f=field('PDF','file'); f.accept='.pdf'; const links=el('div');c.append(links);let urls=[];
        button('Préparer les pages',async()=>{const P=await pdfLib(), d=await pdfFile(f.files[0],P); urls.forEach(URL.revokeObjectURL);urls=[];links.replaceChildren();if(d.getPageCount()>200)throw Error('Limite de 200 pages.');for(let i=0;i<d.getPageCount();i++){const out=await P.PDFDocument.create();out.addPage((await out.copyPages(d,[i]))[0]);const url=URL.createObjectURL(new Blob([await out.save()],{type:'application/pdf'}));urls.push(url);const a=el('a','Page '+(i+1));a.href=url;a.download='page-'+(i+1)+'.pdf';links.append(a,el('br'));}o.textContent='Pages prêtes.';});
    });
    tool('Rotation PDF','Tourner toutes les pages.',({field,button,o})=>{
        const f=field('PDF','file');f.accept='.pdf';const angle=field('Angle (90, 180 ou 270)','number','90');button('Tourner',async()=>{const a=Number(angle.value);if(![90,180,270].includes(a))throw Error('Angle invalide.');const P=await pdfLib(),d=await pdfFile(f.files[0],P);d.getPages().forEach(p=>p.setRotation(P.degrees((p.getRotation().angle+a)%360)));await savePDF(d,'rotation.pdf');o.textContent='PDF créé.';});
    });
    tool('Images vers PDF','PNG et JPEG, une image par page.',({field,button,o})=>{
        const f=field('Images','file');f.accept='image/png,image/jpeg';f.multiple=true;button('Créer le PDF',async()=>{if(!f.files.length)throw Error('Sélectionnez des images.');const P=await pdfLib(),d=await P.PDFDocument.create();for(const file of f.files){const bytes=await file.arrayBuffer();const im=file.type==='image/png'?await d.embedPng(bytes):await d.embedJpg(bytes);const page=d.addPage([595.28,841.89]);const scale=Math.min(555/im.width,802/im.height);const w=im.width*scale,h=im.height*scale;page.drawImage(im,{x:(595.28-w)/2,y:(841.89-h)/2,width:w,height:h});}await savePDF(d,'images.pdf');o.textContent='PDF créé.';});
    });
    tool('Générateur QR code','Texte ou URL, sans envoi du contenu à un serveur.',({field,button,o,c})=>{
        const t=field('Texte ou URL','textarea');const preview=el('div');c.append(preview);button('Générer',async()=>{if(!t.value.trim())throw Error('Saisissez un texte.');const Q=await library('https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js','qrcode');const qr=Q(0,'M');qr.addData(unescape(encodeURIComponent(t.value)));qr.make();const n=qr.getModuleCount(),canvas=el('canvas'),s=8;canvas.width=canvas.height=(n+8)*s;const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.fillStyle='black';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(qr.isDark(y,x))ctx.fillRect((x+4)*s,(y+4)*s,s,s);preview.replaceChildren(canvas);canvas.toBlob(b=>{if(b)download(b,'qrcode.png');});o.textContent='QR code généré.';});
    });
    function wav(buffer,start,end,normalize){const rate=buffer.sampleRate,n=Math.min(2,buffer.numberOfChannels),a=Math.max(0,Math.floor(start*rate)),b=Math.min(buffer.length,Math.floor(end*rate)),len=b-a;if(len<=0)throw Error('Durée invalide.');const channels=Array.from({length:n},(_,i)=>buffer.getChannelData(i));let peak=0;if(normalize)for(const ch of channels)for(let i=a;i<b;i++)peak=Math.max(peak,Math.abs(ch[i]));const gain=normalize&&peak?0.98/peak:1;const raw=new ArrayBuffer(44+len*n*2),v=new DataView(raw);const str=(p,s)=>[...s].forEach((x,i)=>v.setUint8(p+i,x.charCodeAt(0)));str(0,'RIFF');v.setUint32(4,raw.byteLength-8,true);str(8,'WAVE');str(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,n,true);v.setUint32(24,rate,true);v.setUint32(28,rate*n*2,true);v.setUint16(32,n*2,true);v.setUint16(34,16,true);str(36,'data');v.setUint32(40,len*n*2,true);let pos=44;for(let i=a;i<b;i++)for(const ch of channels){const x=Math.max(-1,Math.min(1,ch[i]*gain));v.setInt16(pos,x<0?x*32768:x*32767,true);pos+=2;}return new Blob([raw],{type:'audio/wav'});}
    tool('Convertisseur audio et découpage','Exporter en WAV PCM 16 bits, découper et normaliser les fichiers lisibles par le navigateur.',({field,button,o,c})=>{
        const f=field('Audio','file');f.accept='audio/*';const start=field('Début en secondes','number','0'),end=field('Fin en secondes (0 = fin)','number','0');const norm=field('Normaliser les crêtes','checkbox');button('Convertir en WAV',async()=>{if(!f.files[0])throw Error('Sélectionnez un fichier.');if(f.files[0].size>100*1024*1024)throw Error('Limite de 100 Mio.');const AC=window.AudioContext||window.webkitAudioContext,ctx=new AC();try{const b=await ctx.decodeAudioData(await f.files[0].arrayBuffer());const a=Number(start.value),z=Number(end.value)||b.duration;if(a<0||z<=a||z>b.duration+0.01)throw Error('Intervalle invalide.');download(wav(b,a,z,norm.checked),'audio.wav');o.textContent='WAV créé.';}finally{await ctx.close();}});
    });
    tool('Convertisseur vidéo WebM','Réencodage en temps réel, selon les codecs du navigateur. Audio inclus uniquement si capture de flux disponible.',({field,button,o,c})=>{
        const f=field('Vidéo','file');f.accept='video/*';const video=el('video');video.controls=true;video.playsInline=true;c.append(video);let url,rec,stream;
        button('Convertir en WebM',async()=>{if(rec&&rec.state==='recording')throw Error('Conversion déjà en cours.');if(!f.files[0])throw Error('Sélectionnez une vidéo.');if(!window.MediaRecorder||!MediaRecorder.isTypeSupported('video/webm'))throw Error('Export WebM non pris en charge par ce navigateur.');if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(f.files[0]);video.src=url;await new Promise((res,rej)=>{video.onloadedmetadata=res;video.onerror=()=>rej(Error('Vidéo illisible.'));});if(!Number.isFinite(video.duration)||video.duration>300)throw Error('Limite de 5 minutes.');const capture=video.captureStream||video.mozCaptureStream;if(!capture)throw Error('Capture vidéo indisponible : essayez Chrome ou Firefox.');await video.play();stream=capture.call(video);const chunks=[];rec=new MediaRecorder(stream,{mimeType:'video/webm'});rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};rec.onstop=()=>{stream.getTracks().forEach(t=>t.stop());download(new Blob(chunks,{type:'video/webm'}),'video.webm');o.textContent='Export terminé.';};video.onended=()=>{if(rec.state==='recording')rec.stop();};rec.start(1000);o.textContent='Conversion en cours : laissez la vidéo se lire.';});
        button('Arrêter et exporter',()=>{if(rec?.state==='recording'){video.pause();rec.stop();}});
    });
    tool('Convertisseur de stockage','Unités décimales et binaires.',({field,button,o})=>{const n=field('Octets','number','1000000000');button('Convertir',()=>{const [v]=positive(n);o.textContent=`${v/1e6} Mo · ${v/1e9} Go · ${(v/1048576).toFixed(3)} Mio · ${(v/1073741824).toFixed(3)} Gio`;});});

    // ==================================================
    // PASPEUR ACADEMY
    // ==================================================

    const courses = [

        [
            "Découvrir l'IA locale",
            "Installer LM Studio et charger un modèle GGUF.",
            "La quantification réduit généralement...",
            ["La mémoire nécessaire", "La taille de l'écran"],
            0,
            "https://lmstudio.ai/docs/app"
        ],

        [
            "Montage vidéo",
            "Importer, couper et assembler trois plans.",
            "Qu'est-ce qu'un rush ?",
            ["Une vidéo brute", "Un codec vidéo"],
            0,
            "https://www.blackmagicdesign.com/products/davinciresolve/training"
        ],

        [
            "Développement HTML",
            "Créer une première page web.",
            "Quel langage définit le style visuel ?",
            ["HTML", "CSS"],
            1,
            "https://developer.mozilla.org/fr/docs/Learn_web_development"
        ],

        [
            "ComfyUI",
            "Charger un workflow officiel et générer une image.",
            "Un workflow ComfyUI relie...",
            ["Des nœuds", "Des comptes bancaires"],
            0,
            "https://docs.comfy.org/"
        ]

    ];

    fill("courses", courses.map(
        ([name, description, question, answers, correct, url], index) => {

            const output = el(
                "output",
                load("course" + index, false)
                    ? "Quiz réussi"
                    : "Non terminé"
            );

            const c = card(
                name,
                description,
                link(url, "Accéder au cours"),
                question
            );

            answers.forEach((answer, answerIndex) => {

                const button = el("button", answer);

                button.onclick = () => {

                    if (answerIndex === correct) {

                        output.textContent = "Bonne réponse !";

                        store("course" + index, true);

                    } else {

                        output.textContent = "Réessayez.";

                    }

                };

                c.append(button);

            });

            c.append(output);

            return c;

        }
    ));

    // ==================================================
    // PASPEUR REPAIR
    // ==================================================

    const repairs = [

        [
            "Microphone non reconnu",
            "Vérifiez les autorisations du microphone, le périphérique sélectionné et les paramètres système. Testez le micro dans une autre application."
        ],

        [
            "Écran noir",
            "Vérifiez la source vidéo, les câbles et la résolution. Essayez un autre câble ou un autre écran."
        ],

        [
            "Mémoire GPU insuffisante",
            "Réduisez la résolution, le batch et le contexte. Fermez les applications utilisant la carte graphique. Vérifiez les possibilités d'offload."
        ],

        [
            "Logiciel qui plante",
            "Sauvegardez votre projet, relevez le message d'erreur, vérifiez les exigences officielles et essayez avec un projet vide."
        ]

    ];

    options("issue", repairs.map((r, i) => [i, r[0]]));

    function repair() {

        const selected = repairs[Number($("issue").value)];

        if (selected) {
            fill("repairResult", [card(...selected)]);
        }

    }

    $("issue").onchange = repair;

    repair();

    // ==================================================
    // PASPEUR LAB
    // ==================================================

    fill("resources", [

        card(
            "Workflows ComfyUI",
            "Bibliothèque d'exemples officiels.",
            link("https://comfyanonymous.github.io/ComfyUI_examples/")
        ),

        card(
            "DaVinci Resolve",
            "Formations et ressources officielles.",
            link("https://www.blackmagicdesign.com/products/davinciresolve/training")
        ),

        card(
            "Blender",
            "Documentation et outils de création 3D.",
            link("https://docs.blender.org/manual/en/latest/")
        ),

        card(
            "HTML et CSS",
            "Documentation de développement web.",
            link("https://developer.mozilla.org/fr/")
        )

    ]);

    // ==================================================
    // MOTEUR DE RECHERCHE GLOBAL
    // ==================================================

    $("search").oninput = () => {

        const query = $("search").value.trim().toLowerCase();

        const entries = [

            ...apps.map(x => [x[0], "#pp-ia"]),

            ...models.map(x => [x[0], "#pp-ia"]),

            ...software.map(x => [x.name, "#pp-compare"]),

            ...cpus.map(x => [x[0], "#pp-config"]),

            ...gpus.map(x => [x[0], "#pp-config"]),

            ...toolNames.map(x => [x, "#pp-tools"]),

            ...courses.map(x => [x[0], "#pp-academy"]),

            ...repairs.map(x => [x[0], "#pp-repair"])

        ];

        const results = query
            ? entries.filter(x => x[0].toLowerCase().includes(query))
            : [];

        fill("searchResults", results.map(([name, url]) => {

            const p = el("p");

            p.append(link(url, name));

            return p;

        }));

        if (query && results.length === 0) {

            $("searchResults").textContent = "Aucun résultat.";

        }

    };

}

// ======================================================
// INITIALISATION
// ======================================================

if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", initPasPeur);

} else {

    initPasPeur();

}

})();
