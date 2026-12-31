// Draws docs/preview.png, the 1200x630 picture that chats and social sites show for a link to the atlas,
// and docs/icon.png, the 180x180 seal shown when the page is added to a phone's home screen.
// It needs a browser for the webfonts: run this, open http://localhost:8420, and the page draws them and sends them back to be saved.
import fs from 'fs';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = 8420;
const PREFS = new Function(fs.readFileSync(path.join(root, 'src/prefectures.js'), 'utf8') + '; return PREFS;')();
const map = JSON.parse(fs.readFileSync(path.join(root, 'src/shapes.json'), 'utf8'));
const app = fs.readFileSync(path.join(root, 'src/app.html'), 'utf8');
const root1 = app.slice(app.indexOf(':root {'), app.indexOf('@media (prefers-color-scheme: dark)'));   // the light theme's colours
const colour = Object.fromEntries([...root1.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/gi)].map(m => [m[1], m[2]]));
const slug = r => ({ 'Kyūshū & Okinawa': 'kyushu' })[r] || r.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const shapes = PREFS.map(p => {
  const fill = colour['r-' + slug(p.region)];
  if (!fill) throw new Error('no colour for region ' + p.region);
  const { d = '', di = '' } = map.shapes[p.id];   // di: the part drawn in the Okinawa inset
  return { d: d + di, fill };
});
const fonts = app.match(/https:\/\/fonts\.googleapis\.com\/css2[^"]+/)[0];
const data = { shapes, colour, viewBox: map.viewBox, inset: map.inset, grat: map.grat };

const page = `<!doctype html><html lang="ja"><meta charset="utf-8"><title>Link preview</title>
<link rel="stylesheet" href="${fonts}"><style>body{margin:0;background:#888}canvas{display:block;width:100%;max-width:1200px}</style>
<canvas id="c" width="1200" height="630"></canvas><p id="s">drawing…</p>
<script type="module">
const D = ${JSON.stringify(data)}, C = D.colour, x = document.getElementById('c').getContext('2d');
const MINCHO = '"Shippori Mincho B1"', GOTHIC = '"Zen Kaku Gothic New"';
const L1 = '都道府県', L2 = 'Todofuken Atlas', L3 = ['Explore Japan’s 47 prefectures,', 'then quiz yourself on the map.'];
for (const [f, s] of [['800 120px ' + MINCHO, L1], ['800 54px ' + MINCHO, L2], ['500 25px ' + GOTHIC, L3.join('')]])
  if (!(await document.fonts.load(f, s)).length) throw new Error('font did not load: ' + f);
// paper
x.fillStyle = C.surface; x.fillRect(0, 0, 1200, 630);
// the map: sea with seigaiha waves, graticule, land, Okinawa inset
const M = { x: 590, y: 22, w: 586, h: 586 };
x.save(); x.beginPath(); x.rect(M.x, M.y, M.w, M.h); x.clip();
x.fillStyle = C.sea; x.fillRect(M.x, M.y, M.w, M.h);
x.strokeStyle = '#bdcecb'; x.lineWidth = 1.3;
for (let r = 0, y = M.y - 12; y < M.y + M.h + 36; y += 12, r++) for (let cx = M.x + (r % 2 ? 0 : 24); cx < M.x + M.w + 48; cx += 48)
  for (const rad of [23, 17, 11, 5]) { x.beginPath(); x.arc(cx, y, rad, 0, 7); if (rad === 23) x.fill(); x.stroke(); }
const [vx, vy, vw, vh] = D.viewBox, k = Math.min(M.w / vw, M.h / vh);
x.translate(M.x + (M.w - vw * k) / 2 - vx * k, M.y + (M.h - vh * k) / 2 - vy * k); x.scale(k, k);
x.strokeStyle = C.grat; x.lineWidth = 1 / k; x.stroke(new Path2D(D.grat));
x.fillStyle = C.sea; x.fillRect(D.inset.x, D.inset.y, D.inset.w, D.inset.h);
x.strokeStyle = C.edge; x.lineWidth = 1.5 / k; x.strokeRect(D.inset.x, D.inset.y, D.inset.w, D.inset.h);
x.lineJoin = 'round';
for (const s of D.shapes) { const p = new Path2D(s.d); x.fillStyle = s.fill; x.fill(p); x.strokeStyle = C.sep; x.lineWidth = 1.1 / k; x.stroke(p); }
x.restore();
// a double rule, as on a printed map sheet
x.strokeStyle = C.ink; x.lineWidth = 3; x.strokeRect(M.x, M.y, M.w, M.h); x.lineWidth = 1; x.strokeRect(M.x + 6.5, M.y + 6.5, M.w - 13, M.h - 13);
// the title
const X = 48;
x.fillStyle = C.shu; x.beginPath(); x.roundRect(X, 104, 68, 68, 6); x.fill();
x.fillStyle = '#fff'; x.font = '800 46px ' + MINCHO; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('都', X + 34, 139);
x.textAlign = 'left'; x.textBaseline = 'alphabetic';
x.fillStyle = C.ink; x.font = '800 120px ' + MINCHO; x.fillText(L1, X - 6, 318);
x.font = '800 54px ' + MINCHO; x.fillText(L2, X, 402);
const o0 = x.measureText('Tod').width, o1 = x.measureText('Todo').width;   // Shippori Mincho has no ō: its macron is drawn
x.fillRect(X + o0 + (o1 - o0) * .2, 402 - 37, (o1 - o0) * .6, 4);
x.fillStyle = C.muted; x.font = '500 28px ' + GOTHIC; L3.forEach((l, i) => x.fillText(l, X, 468 + i * 42));
// the icon: the seal filling the square, since phones round the corners themselves
const ic = Object.assign(document.createElement('canvas'), { width: 180, height: 180 }), i = ic.getContext('2d');
i.fillStyle = C.shu; i.fillRect(0, 0, 180, 180);
i.fillStyle = '#fff'; i.font = '800 120px ' + MINCHO; i.textAlign = 'center'; i.textBaseline = 'middle'; i.fillText('都', 90, 93);
const save = async (canvas, name) => (await fetch('/save/' + name, { method: 'POST', body: await new Promise(r => canvas.toBlob(r, 'image/png')) })).text();
document.getElementById('s').textContent = [await save(document.getElementById('c'), 'preview.png'), await save(ic, 'icon.png')].join(', ');
</script></html>`;

http.createServer((req, res) => {
  const name = ['preview.png', 'icon.png'].find(n => req.url === '/save/' + n);
  if (req.method === 'POST' && name) {
    const parts = [];
    req.on('data', c => parts.push(c)).on('end', () => {
      const png = Buffer.concat(parts);
      if (png.readUInt32BE(0) !== 0x89504e47) { res.writeHead(400).end('not a PNG'); return; }
      fs.writeFileSync(path.join(root, 'docs', name), png);
      console.log('wrote docs/' + name, Math.round(png.length / 1024) + ' KB (Ctrl+C to stop)');
      res.end('saved docs/' + name);
    });
    return;
  }
  res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }).end(page);
}).listen(PORT, '127.0.0.1', () => console.log(`open http://localhost:${PORT} to draw docs/preview.png and docs/icon.png`));
