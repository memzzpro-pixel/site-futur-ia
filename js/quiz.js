/* ============================================================
   QUIZ — js/quiz.js   (page quiz.html)
   Affiche une question à la fois, dit si la réponse est bonne,
   montre une explication, puis donne le score à la fin.
   ============================================================ */

/* ---------- 1. LES QUESTIONS ----------
   ✏️ C'EST ICI QU'ON ÉCRIT LE CONTENU.
   question    : le texte de la question
   choix       : les réponses possibles (on peut en mettre 2, 3 ou 4)
   bonne       : le numéro de la bonne réponse (0 = la première, 1 = la deuxième...)
   explication : la phrase affichée après avoir répondu
   Astuce : on écrit les apostrophes avec le signe ’ (et non ').           */
const questions = [
  {
    question: 'C’est quoi, l’intelligence artificielle?',
    choix: ['Un robot qui ressent des émotions', 'Une technologie qui permet aux machines d’imiter certaines capacités humaines', 'Un ordinateur qui ne fait jamais d’erreurs', 'Un logiciel qui sert seulement à jouer aux échecs'],
    bonne: 1,
    explication: 'L’IA permet aux machines d’imiter certaines capacités humaines : apprendre, raisonner, créer du contenu ou prendre des décisions.'
  },
  {
    question: 'Qui a proposé l’expression « intelligence artificielle », en 1956?',
    choix: ['Alan Turing', 'Garry Kasparov', 'John McCarthy', 'Yoshua Bengio'],
    bonne: 2,
    explication: 'C’est John McCarthy, à la conférence de Dartmouth, aux États-Unis. Alan Turing, lui, avait posé la question « une machine peut-elle penser? » en 1950.'
  },
  {
    question: 'Quel type d’IA utilise-t-on aujourd’hui?',
    choix: ['L’IA faible', 'L’IA forte', 'L’IA consciente', 'Les trois en même temps'],
    bonne: 0,
    explication: 'On utilise l’IA faible, faite pour des tâches précises. L’IA forte, capable de penser de façon générale comme un humain, reste une idée théorique.'
  },
  {
    question: 'Comment s’appelle la méthode où une machine apprend à partir d’exemples, sans qu’on écrive chaque règle à la main?',
    choix: ['Le test de Turing', 'Un système expert', 'Un algorithme de recette', 'L’apprentissage automatique'],
    bonne: 3,
    explication: 'C’est l’apprentissage automatique (machine learning). On montre à la machine plein d’exemples et elle trouve elle-même les régularités.'
  },
  {
    question: 'Qu’est-ce que le premier « hiver de l’IA »?',
    choix: ['Une période où la recherche sur l’IA a beaucoup ralenti', 'Une IA qui prédit la météo', 'Le nom du premier robot autonome', 'Le lancement de ChatGPT'],
    bonne: 0,
    explication: 'Après le rapport Lighthill, en 1973, le financement a baissé et la recherche a beaucoup ralenti jusqu’en 1980.'
  },
  {
    question: 'Combien de personnes utilisaient ChatGPT deux mois après son lancement?',
    choix: ['Environ 1 million', 'Environ 10 millions', 'Plus de 100 millions', 'Plus de 5 milliards'],
    bonne: 2,
    explication: 'Plus de 100 millions de personnes l’utilisaient en seulement deux mois, ce qui a rendu l’IA générative accessible à tout le monde.'
  },
  {
    question: 'Qu’est-ce qu’un biais, en IA?',
    choix: ['Un virus qui attaque l’ordinateur', 'Une erreur qui pousse l’IA à traiter certaines personnes de façon injuste', 'Une IA qui crée des images', 'Une panne d’électricité'],
    bonne: 1,
    explication: 'Un biais vient souvent des données d’entraînement : si elles contiennent des préjugés, l’IA les reproduit.'
  },
  {
    question: 'Un radiologiste signe un rapport produit par l’IA sans le vérifier, et le rapport contient une erreur. Qui est responsable?',
    choix: ['L’IA', 'La compagnie qui a créé l’IA', 'Personne', 'Le radiologiste'],
    bonne: 3,
    explication: 'Selon le Collège des médecins du Québec, c’est le médecin qui reste responsable de ses décisions, peu importe l’outil.'
  },
  {
    question: 'Selon l’OCDE, environ quelle part des emplois risque de disparaître à cause de l’automatisation?',
    choix: ['4 %', '14 %', '34 %', '55 %'],
    bonne: 1,
    explication: 'Environ 14 % des emplois risquent de disparaître, et 34 % seront profondément transformés.'
  },
  {
    question: 'Quelles sont les trois catégories de risques du rapport international sur la sécurité de l’IA?',
    choix: ['Les virus, les robots et les pannes', 'L’école, la santé et le travail', 'L’utilisation malveillante, les dysfonctionnements et les risques pour toute la société', 'Le passé, le présent et le futur'],
    bonne: 2,
    explication: 'Le rapport, dirigé par Yoshua Bengio, classe les risques en trois catégories : l’utilisation malveillante, les dysfonctionnements et les risques pour toute la société.'
  }
];

// ---------- 2. On trouve les éléments de la page ----------
const zoneQuiz = document.getElementById('quiz');
const zoneResultat = document.getElementById('quiz-resultat');
const texteNumero = document.getElementById('quiz-numero');
const texteTotal = document.getElementById('quiz-total');
const barre = document.getElementById('quiz-progression');
const texteQuestion = document.getElementById('quiz-question');
const zoneChoix = document.getElementById('quiz-choix');
const zoneRetour = document.getElementById('quiz-retour');
const boutonPrecedent = document.getElementById('quiz-precedent');
const boutonSuivant = document.getElementById('quiz-suivant');
const texteScore = document.getElementById('quiz-score');
const boutonRecommencer = document.getElementById('quiz-recommencer');

// ---------- 3. La « mémoire » du quiz ----------
let position = 0;      // numéro de la question affichée (0 = la première)
let reponses = [];     // la réponse choisie pour chaque question
let dernierePosition = -1;   // sert à savoir si on vient de changer de question

// ---------- 4. On affiche une question ----------
function afficherQuestion() {
  const question = questions[position];
  const reponseDonnee = reponses[position];           // undefined si pas encore répondu
  const dejaRepondu = reponseDonnee !== undefined;

  texteNumero.textContent = position + 1;
  texteTotal.textContent = questions.length;
  barre.style.width = ((position + 1) / questions.length * 100) + '%';
  texteQuestion.textContent = (position + 1) + '. ' + question.question;

  // On crée un bouton par choix de réponse
  zoneChoix.innerHTML = '';
  question.choix.forEach(function (choix, numero) {
    const bouton = document.createElement('button');
    bouton.className = 'quiz-option';
    bouton.textContent = choix;
    bouton.disabled = dejaRepondu;

    // Si on a déjà répondu : vert pour la bonne réponse, rouge pour l'erreur
    if (dejaRepondu && numero === question.bonne) {
      bouton.classList.add('bonne');
    }
    if (dejaRepondu && numero === reponseDonnee && numero !== question.bonne) {
      bouton.classList.add('mauvaise');
    }

    bouton.addEventListener('click', function () {
      reponses[position] = numero;   // on retient la réponse
      afficherQuestion();            // et on réaffiche la question avec la correction
    });
    zoneChoix.appendChild(bouton);
  });

  // Animation : quand on change de question, la question et les choix
  // apparaissent en douceur (effet défini dans style.css)
  if (position !== dernierePosition) {
    zoneQuiz.classList.remove('apparait');
    void zoneQuiz.offsetWidth;       // force le navigateur à repartir à zéro
    zoneQuiz.classList.add('apparait');
    dernierePosition = position;
  }

  // Le message de correction avec l'explication
  if (dejaRepondu) {
    const estBonne = reponseDonnee === question.bonne;
    zoneRetour.innerHTML = '<strong>' + (estBonne ? 'Bonne réponse!' : 'Pas tout à fait.') + '</strong>' + question.explication;
    zoneRetour.hidden = false;
  } else {
    zoneRetour.hidden = true;
  }

  // Les boutons du bas
  boutonPrecedent.disabled = position === 0;
  boutonSuivant.disabled = !dejaRepondu;   // il faut répondre avant de continuer
  const estLaDerniere = position === questions.length - 1;
  boutonSuivant.textContent = estLaDerniere ? 'Voir mon résultat →' : 'Question suivante →';
}

// ---------- 5. On affiche le résultat final ----------
function afficherResultat() {
  let score = 0;
  questions.forEach(function (question, numero) {
    if (reponses[numero] === question.bonne) {
      score = score + 1;
    }
  });
  texteScore.textContent = score + ' / ' + questions.length;
  zoneQuiz.hidden = true;
  zoneResultat.hidden = false;
}

// ---------- 6. Les boutons ----------
boutonSuivant.addEventListener('click', function () {
  if (position === questions.length - 1) {
    afficherResultat();
  } else {
    position = position + 1;
    afficherQuestion();
  }
});

boutonPrecedent.addEventListener('click', function () {
  position = position - 1;
  afficherQuestion();
});

boutonRecommencer.addEventListener('click', function () {
  position = 0;
  reponses = [];
  dernierePosition = -1;
  zoneResultat.hidden = true;
  zoneQuiz.hidden = false;
  afficherQuestion();
});

// Au chargement de la page, on affiche la première question
afficherQuestion();
