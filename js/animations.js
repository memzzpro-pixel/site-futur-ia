/* ============================================================
   ANIMATIONS DE CLIC — js/animations.js   (chargé sur toutes les pages)
   Quand on clique sur un bouton, une « onde » part de l'endroit
   exact du clic et s'efface. Le style de l'onde est dans
   css/style.css (section 20).
   ============================================================ */

// Les éléments qui reçoivent l'effet d'onde
const SELECTEUR_ONDE = '.bouton, .frise-fleche, .quiz-option, .onglets a';

document.addEventListener('pointerdown', function (evenement) {
  // On vérifie si le clic est sur un de ces éléments
  const cible = evenement.target.closest(SELECTEUR_ONDE);
  if (!cible || cible.disabled) {
    return;
  }

  // On calcule la position du clic à l'intérieur de l'élément
  const cadre = cible.getBoundingClientRect();
  const taille = Math.max(cadre.width, cadre.height) * 2;

  // On crée l'onde : un petit cercle qui grandit puis disparaît
  const onde = document.createElement('span');
  onde.className = 'onde';
  onde.style.width = taille + 'px';
  onde.style.height = taille + 'px';
  onde.style.left = (evenement.clientX - cadre.left - taille / 2) + 'px';
  onde.style.top = (evenement.clientY - cadre.top - taille / 2) + 'px';
  cible.appendChild(onde);

  // Quand l'animation est finie, on enlève l'onde de la page
  onde.addEventListener('animationend', function () {
    onde.remove();
  });
});
