/* ============================================================
   MENU — js/menu.js   (chargé sur toutes les pages)
   1. Le bouton hamburger ouvre et ferme le menu sur cellulaire.
   2. Les menus déroulants « Comprendre » et « Impacts » s'ouvrent au clic.
   ============================================================ */

// ---------- 1. Menu hamburger ----------
const boutonMenu = document.querySelector('.bouton-menu');
const menu = document.querySelector('.menu');

boutonMenu.addEventListener('click', function () {
  // On ajoute ou on enlève la classe « ouvert » (définie dans style.css)
  const estOuvert = menu.classList.toggle('ouvert');

  // On indique aux lecteurs d'écran si le menu est ouvert (accessibilité)
  boutonMenu.setAttribute('aria-expanded', estOuvert);
  boutonMenu.setAttribute('aria-label', estOuvert ? 'Fermer le menu' : 'Ouvrir le menu');
});

// ---------- 2. Menus déroulants ----------
const groupes = document.querySelectorAll('.menu-groupe');

// Ferme tous les menus déroulants (sauf celui qu'on veut garder ouvert)
function fermerLesGroupes(saufCeluiCi) {
  groupes.forEach(function (groupe) {
    if (groupe !== saufCeluiCi) {
      groupe.classList.remove('ouvert');
      groupe.querySelector('.menu-bouton').setAttribute('aria-expanded', 'false');
    }
  });
}

groupes.forEach(function (groupe) {
  const bouton = groupe.querySelector('.menu-bouton');

  bouton.addEventListener('click', function () {
    fermerLesGroupes(groupe);
    const estOuvert = groupe.classList.toggle('ouvert');
    bouton.setAttribute('aria-expanded', estOuvert);
  });
});

// Un clic ailleurs sur la page ferme les menus déroulants
document.addEventListener('click', function (evenement) {
  if (!evenement.target.closest('.menu-groupe')) {
    fermerLesGroupes(null);
  }
});

// La touche Échap ferme aussi les menus
document.addEventListener('keydown', function (evenement) {
  if (evenement.key === 'Escape') {
    fermerLesGroupes(null);
  }
});
