/* ============================================================
   LIGNE DU TEMPS — js/timeline.js   (page histoire.html)
   On clique sur une année (ou sur les flèches) pour afficher
   l'événement correspondant.
   ============================================================ */

/* ---------- 1. LES ÉVÉNEMENTS ----------
   ✏️ C'EST ICI QU'ON ÉCRIT LE CONTENU.
   Pour chaque événement : l'année, un titre court, un texte et sa source.
   Pour en ajouter un, copier un bloc { ... }, et le coller au bon endroit.
   Pour ajouter une image : image: 'images/nom-du-fichier.jpg'
   Astuce : on écrit les apostrophes avec le signe ’ (et non ') pour ne
   pas « casser » le texte entre les guillemets simples.                 */
const evenements = [
  {
    annee: '1950',
    titre: 'Alan Turing pose la question',
    texte: 'Le mathématicien britannique Alan Turing publie un article où il se demande si les machines peuvent penser. Il imagine un test pour voir si une machine peut imiter une conversation humaine au point qu’on ne puisse plus la distinguer d’une vraie personne.',
    source: 'Presse-citron (2025), note 1',
    image: 'images/frise-1950.svg'
  },
  {
    annee: '1956',
    titre: 'La naissance de l’IA',
    texte: 'À la conférence de Dartmouth, aux États-Unis, John McCarthy propose l’expression « intelligence artificielle ». C’est ce qu’on considère comme la naissance officielle de ce domaine de recherche.',
    source: 'Presse-citron (2025), note 1',
    image: 'images/frise-1956.svg'
  },
  {
    annee: '1973',
    titre: 'Le premier hiver de l’IA',
    texte: 'Le rapport Lighthill critique les promesses non tenues de l’IA : les premiers programmes marchent surtout dans des situations simples. Le financement baisse et la recherche ralentit beaucoup jusqu’en 1980.',
    source: 'Presse-citron (2025), note 1',
    image: 'images/frise-1973.svg'
  },
  {
    annee: '1980',
    titre: 'Le retour des systèmes experts',
    texte: 'Dans les années 1980, l’IA revient à la mode grâce aux systèmes experts, des programmes qui imitent la façon de raisonner des spécialistes. Le système MYCIN, par exemple, est conçu pour aider au diagnostic médical.',
    source: 'Presse-citron (2025), note 1',
    image: 'images/frise-1980.svg'
  },
  {
    annee: '1997',
    titre: 'Deep Blue bat Garry Kasparov',
    texte: 'Deep Blue, un ordinateur créé par IBM, gagne un match contre le joueur d’échecs Garry Kasparov. C’est une étape importante dans le développement de l’IA.',
    source: 'Presse-citron (2025), note 1',
    image: 'images/frise-1997.svg'
  },
  {
    annee: '2012',
    titre: 'L’essor de l’apprentissage profond',
    texte: 'Des chercheurs comme Geoffrey Hinton et Yann LeCun font avancer l’apprentissage profond. Grâce à cette technologie, les ordinateurs deviennent beaucoup meilleurs pour reconnaître des images.',
    source: 'Presse-citron (2025), note 1',
    image: 'images/frise-2012.svg'
  },
  {
    annee: '2016',
    titre: 'AlphaGo bat Lee Sedol',
    texte: 'Le programme AlphaGo bat Lee Sedol, l’un des meilleurs joueurs de go au monde. Ça montre que l’IA est capable de s’attaquer à des problèmes vraiment complexes.',
    source: 'Presse-citron (2025), note 1',
    image: 'images/frise-2016.svg'
  },
  {
    annee: '2022',
    titre: 'Le lancement de ChatGPT',
    texte: 'Le 30 novembre 2022, l’entreprise OpenAI lance ChatGPT, une IA capable d’écrire des textes et de répondre à des questions. Plus de 100 millions de personnes l’utilisent en seulement deux mois. L’IA générative devient accessible à tout le monde.',
    source: 'Presse-citron (2025) et Société Générale (2024), notes 1 et 3',
    image: 'images/frise-2022.svg'
  }
];

// ---------- 2. On trouve les éléments de la page ----------
const piste = document.getElementById('frise-piste');
const flechePrecedent = document.getElementById('frise-precedent');
const flecheSuivant = document.getElementById('frise-suivant');
const fiche = document.querySelector('.frise-fiche');
const ficheAnnee = document.getElementById('frise-annee');
const ficheTitre = document.getElementById('frise-titre');
const ficheTexte = document.getElementById('frise-texte');
const ficheImage = document.getElementById('frise-image');
const ficheSource = document.getElementById('frise-source');
const ficheCompteur = document.getElementById('frise-compteur');

let position = 0;   // numéro de l'événement affiché (0 = le premier)

// ---------- 3. On crée un bouton par année sur la ligne ----------
evenements.forEach(function (evenement, numero) {
  const bouton = document.createElement('button');
  bouton.className = 'frise-point';
  bouton.textContent = evenement.annee;
  bouton.addEventListener('click', function () {
    afficher(numero);
  });
  piste.appendChild(bouton);
});

// ---------- 4. On affiche l'événement choisi ----------
function afficher(numero) {
  position = numero;
  const evenement = evenements[numero];

  ficheAnnee.textContent = evenement.annee;
  ficheTitre.textContent = evenement.titre;
  ficheTexte.textContent = evenement.texte;
  ficheSource.textContent = 'Source : ' + evenement.source;
  ficheCompteur.textContent = 'Événement ' + (numero + 1) + ' sur ' + evenements.length;

  // Animation : on enlève puis on remet la classe « apparait » pour rejouer
  // l'effet d'apparition (défini dans style.css) à chaque changement
  fiche.classList.remove('apparait');
  void fiche.offsetWidth;            // force le navigateur à repartir à zéro
  fiche.classList.add('apparait');

  // L'image, s'il y en a une ; sinon on laisse l'emplacement vide
  if (evenement.image) {
    ficheImage.innerHTML = '<img src="' + evenement.image + '" alt="' + evenement.titre + '">';
    ficheImage.classList.remove('image-a-venir');
    fiche.classList.remove('sans-image');
  } else {
    // Pas d'image : on cache l'emplacement et le texte prend toute la largeur
    ficheImage.textContent = '';
    fiche.classList.add('sans-image');
  }

  // On met en évidence l'année choisie
  const boutons = piste.querySelectorAll('.frise-point');
  boutons.forEach(function (bouton, i) {
    bouton.classList.toggle('actif', i === numero);
    bouton.setAttribute('aria-pressed', i === numero);
  });
  // Sur un petit écran, on fait défiler la ligne pour centrer l'année choisie
  // (seulement la ligne, pas toute la page)
  const frise = piste.parentElement;
  const bouton = boutons[numero];
  frise.scrollTo({
    left: bouton.offsetLeft - frise.clientWidth / 2 + bouton.offsetWidth / 2,
    behavior: 'smooth'
  });

  // On désactive les flèches au début et à la fin
  flechePrecedent.disabled = numero === 0;
  flecheSuivant.disabled = numero === evenements.length - 1;
}

// ---------- 5. Les flèches ----------
flechePrecedent.addEventListener('click', function () {
  afficher(position - 1);
});
flecheSuivant.addEventListener('click', function () {
  afficher(position + 1);
});

// Au chargement de la page, on affiche le premier événement
afficher(0);
