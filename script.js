const opening = document.querySelector('#opening');
const invitation = document.querySelector('#invitation');
const video = document.querySelector('#meet-video');
const videoHint = document.querySelector('#video-hint');
let opened = false;

function openInvitation() {
  if (opened) return;
  opened = true;
  opening.classList.add('opened');
  invitation.classList.add('visible');
  window.setTimeout(() => document.querySelector('#welcome').scrollIntoView({ behavior: 'smooth' }), 650);
}

document.querySelector('#skip-button').addEventListener('click', openInvitation);
video.addEventListener('loadeddata', () => {
  opening.classList.add('video-active');
  videoHint.hidden = true;
  video.play().catch(() => {});
});
video.addEventListener('ended', openInvitation);
// If the example film has not been supplied, the illustrated opening holds briefly, then continues.
window.setTimeout(openInvitation, 10000);

const card = document.querySelector('#date-card');
const canvas = document.querySelector('#flower-cover');
const ctx = canvas.getContext('2d');
const label = document.querySelector('#cover-label');
const erasedStrokes = [];
let drawing = false;
let coverRevealed = false;

function drawFlower(x, y, size, color, petals = 6) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  for (let i = 0; i < petals; i++) {
    ctx.rotate((Math.PI * 2) / petals);
    ctx.beginPath();
    ctx.ellipse(0, -size * .55, size * .2, size * .5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.beginPath();
  ctx.arc(0, 0, size * .19, 0, Math.PI * 2);
  ctx.fillStyle = '#b08c53';
  ctx.fill();
  ctx.restore();
}

function paintCover() {
  const rect = canvas.getBoundingClientRect();
  const scale = window.devicePixelRatio || 1;
  canvas.width = Math.round(rect.width * scale);
  canvas.height = Math.round(rect.height * scale);
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  if (coverRevealed) return;
  const w = rect.width, h = rect.height;
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#dfd0b1';
  ctx.fillRect(0, 0, w, h);
  // Light botanical paper grain and scattered hand-drawn-style blooms.
  ctx.fillStyle = '#fff8e9';
  for (let i = 0; i < 210; i++) {
    const x = ((i * 67) % 997) / 997 * w;
    const y = ((i * 131) % 991) / 991 * h;
    ctx.globalAlpha = .16;
    ctx.fillRect(x, y, 1, 1);
  }
  ctx.globalAlpha = .88;
  [[.13,.18,19],[.37,.14,13],[.68,.17,20],[.88,.25,14],[.19,.48,15],[.81,.49,18],[.33,.76,19],[.58,.85,14],[.92,.8,20],[.09,.83,12],[.53,.38,11],[.48,.57,12],[.71,.69,12]].forEach(([x,y,s], i) => drawFlower(x*w, y*h, s, i%2 ? '#f1e6cf' : '#f6ead1', i%3 ? 6 : 7));
  // Preserve the visitor's sketch if the device rotates while the card is open.
  ctx.globalCompositeOperation = 'destination-out';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = 45;
  for (const points of erasedStrokes) {
    if (!points.length) continue;
    ctx.beginPath();
    points.forEach(([x,y], i) => i ? ctx.lineTo(x*w, y*h) : ctx.moveTo(x*w, y*h));
    if (points.length === 1) { const [x,y] = points[0]; ctx.lineTo(x*w + .1, y*h + .1); }
    ctx.stroke();
  }
  ctx.globalCompositeOperation = 'source-over';
}
function position(event) {
  const r = canvas.getBoundingClientRect();
  return [Math.max(0,Math.min(1,(event.clientX-r.left)/r.width)), Math.max(0,Math.min(1,(event.clientY-r.top)/r.height))];
}
canvas.addEventListener('pointerdown', event => {
  drawing = true;
  canvas.setPointerCapture(event.pointerId);
  erasedStrokes.push([position(event)]);
  renderEraseLine();
});
canvas.addEventListener('pointermove', event => {
  if (!drawing) return;
  erasedStrokes.at(-1).push(position(event));
  renderEraseLine();
});
function renderEraseLine() {
  const r = canvas.getBoundingClientRect();
  const points = erasedStrokes.at(-1);
  ctx.globalCompositeOperation = 'destination-out';
  ctx.lineWidth = 45; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath();
  points.forEach(([x,y], i) => i ? ctx.lineTo(x*r.width,y*r.height) : ctx.moveTo(x*r.width,y*r.height));
  if (points.length === 1) { const [x,y] = points[0]; ctx.lineTo(x*r.width+.1,y*r.height+.1); }
  ctx.stroke(); ctx.globalCompositeOperation = 'source-over';
  if (erasedStrokes.reduce((n,s) => n+s.length,0) > 22) { card.classList.add('cleared'); label.hidden = true; }
}
canvas.addEventListener('pointerup', () => { drawing = false; });
canvas.addEventListener('pointercancel', () => { drawing = false; });
document.querySelector('#reveal-button').addEventListener('click', () => {
  coverRevealed = true;
  erasedStrokes.length = 0;
  card.classList.add('cleared');
  label.hidden = true;
  ctx.clearRect(0,0,canvas.width,canvas.height);
});
window.addEventListener('resize', paintCover);
paintCover();
