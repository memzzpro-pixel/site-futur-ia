/* ============================================================
   ILLUSTRATION DE L'ACCUEIL — js/reseau.js
   Dessine une sphère de points reliés entre eux (comme un réseau
   de neurones) qui tourne lentement. Tout est dessiné par le code,
   dans la balise <canvas id="reseau"> : aucune image à télécharger.
   ============================================================ */

const canevas = document.getElementById('reseau');
const dessin = canevas.getContext('2d');

// ---------- Réglages faciles à modifier ----------
const NOMBRE_DE_POINTS = 110;   // plus il y en a, plus le réseau est dense
const DISTANCE_DES_LIENS = 0.52; // distance maximale entre deux points reliés
const VITESSE = 0.0012;          // vitesse de rotation
const CYAN = [34, 211, 238];     // #22D3EE
const VIOLET = [139, 92, 246];   // #8B5CF6

// ---------- 1. On place les points sur une sphère ----------
// (méthode de la « spirale de Fibonacci » : les points sont bien répartis)
const points = [];
for (let i = 0; i < NOMBRE_DE_POINTS; i++) {
  const y = 1 - (i / (NOMBRE_DE_POINTS - 1)) * 2;      // de 1 à -1
  const rayon = Math.sqrt(1 - y * y);
  const angle = i * Math.PI * (3 - Math.sqrt(5));
  points.push({ x: Math.cos(angle) * rayon, y: y, z: Math.sin(angle) * rayon });
}

// ---------- 2. On note quels points sont assez proches pour être reliés ----------
const liens = [];
for (let a = 0; a < points.length; a++) {
  for (let b = a + 1; b < points.length; b++) {
    const dx = points[a].x - points[b].x;
    const dy = points[a].y - points[b].y;
    const dz = points[a].z - points[b].z;
    if (Math.sqrt(dx * dx + dy * dy + dz * dz) < DISTANCE_DES_LIENS) {
      liens.push([a, b]);
    }
  }
}

// ---------- 3. On adapte le canevas à la taille de l'écran ----------
let taille = 0;
function ajusterLaTaille() {
  const pixels = window.devicePixelRatio || 1;   // écrans haute définition
  taille = canevas.clientWidth;
  canevas.width = taille * pixels;
  canevas.height = canevas.clientHeight * pixels;
  dessin.setTransform(pixels, 0, 0, pixels, 0, 0);
}

// Mélange le cyan et le violet : melange = 0 donne cyan, 1 donne violet
function couleur(melange, opacite) {
  const r = Math.round(CYAN[0] + (VIOLET[0] - CYAN[0]) * melange);
  const v = Math.round(CYAN[1] + (VIOLET[1] - CYAN[1]) * melange);
  const b = Math.round(CYAN[2] + (VIOLET[2] - CYAN[2]) * melange);
  return 'rgba(' + r + ',' + v + ',' + b + ',' + opacite + ')';
}

// ---------- 4. On dessine une image de l'animation ----------
let rotation = 0.6;

function dessiner() {
  const centreX = taille / 2;
  const centreY = canevas.clientHeight / 2;
  const echelle = Math.min(taille, canevas.clientHeight) * 0.42;

  dessin.clearRect(0, 0, taille, canevas.clientHeight);

  // On fait tourner chaque point autour de l'axe vertical, puis on le projette en 2D
  const projetes = points.map(function (p) {
    const x = p.x * Math.cos(rotation) + p.z * Math.sin(rotation);
    const z = -p.x * Math.sin(rotation) + p.z * Math.cos(rotation);
    return {
      x: centreX + x * echelle,
      y: centreY + p.y * echelle,
      profondeur: (z + 1) / 2,          // 0 = derrière, 1 = devant
      melange: (x + 1) / 2              // 0 = à gauche (cyan), 1 = à droite (violet)
    };
  });

  // Les lignes
  dessin.lineWidth = 1;
  liens.forEach(function (lien) {
    const a = projetes[lien[0]];
    const b = projetes[lien[1]];
    const profondeur = (a.profondeur + b.profondeur) / 2;
    dessin.strokeStyle = couleur((a.melange + b.melange) / 2, 0.06 + profondeur * 0.3);
    dessin.beginPath();
    dessin.moveTo(a.x, a.y);
    dessin.lineTo(b.x, b.y);
    dessin.stroke();
  });

  // Les points (plus gros et plus brillants quand ils sont devant)
  projetes.forEach(function (p) {
    dessin.fillStyle = couleur(p.melange, 0.25 + p.profondeur * 0.75);
    dessin.beginPath();
    dessin.arc(p.x, p.y, 1.2 + p.profondeur * 2.4, 0, Math.PI * 2);
    dessin.fill();
  });
}

// ---------- 5. On lance l'animation ----------
// Si la personne a demandé à son appareil de réduire les animations, on dessine une image fixe.
const sansAnimation = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function animer() {
  rotation += VITESSE;
  dessiner();
  requestAnimationFrame(animer);
}

ajusterLaTaille();
window.addEventListener('resize', function () {
  ajusterLaTaille();
  dessiner();
});

if (sansAnimation) {
  dessiner();
} else {
  animer();
}
