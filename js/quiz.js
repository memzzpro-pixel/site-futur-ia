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
   explication : la phrase affichée après avoir répondu                    */
const questions = [
  { question: 'Question 1 à écrire', choix: ['Choix A', 'Choix B', 'Choix C', 'Choix D'], bonne: 0, explication: 'Explication à venir : pourquoi c\'est la bonne réponse.' },
  { question: 'Question 2 à écrire', choix: ['Choix A', 'Choix B', 'Choix C', 'Choix D'], bonne: 0, explication: 'Explication à venir : pourquoi c\'est la bonne réponse.' },
  { question: 'Question 3 à écrire', choix: ['Choix A', 'Choix B', 'Choix C', 'Choix D'], bonne: 0, explication: 'Explication à venir : pourquoi c\'est la bonne réponse.' },
  { question: 'Question 4 à écrire', choix: ['Choix A', 'Choix B', 'Choix C', 'Choix D'], bonne: 0, explication: 'Explication à venir : pourquoi c\'est la bonne réponse.' },
  { question: 'Question 5 à écrire', choix: ['Choix A', 'Choix B', 'Choix C', 'Choix D'], bonne: 0, explication: 'Explication à venir : pourquoi c\'est la bonne réponse.' },
  { question: 'Question 6 à écrire', choix: ['Choix A', 'Choix B', 'Choix C', 'Choix D'], bonne: 0, explication: 'Explication à venir : pourquoi c\'est la bonne réponse.' },
  { question: 'Question 7 à écrire', choix: ['Choix A', 'Choix B', 'Choix C', 'Choix D'], bonne: 0, explication: 'Explication à venir : pourquoi c\'est la bonne réponse.' },
  { question: 'Question 8 à écrire', choix: ['Choix A', 'Choix B', 'Choix C', 'Choix D'], bonne: 0, explication: 'Explication à venir : pourquoi c\'est la bonne réponse.' },
  { question: 'Question 9 à écrire', choix: ['Choix A', 'Choix B', 'Choix C', 'Choix D'], bonne: 0, explication: 'Explication à venir : pourquoi c\'est la bonne réponse.' },
  { question: 'Question 10 à écrire', choix: ['Choix A', 'Choix B', 'Choix C', 'Choix D'], bonne: 0, explication: 'Explication à venir : pourquoi c\'est la bonne réponse.' }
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
