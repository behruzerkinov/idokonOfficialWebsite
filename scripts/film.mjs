// The one-sale film: catalogue → cart → payment, made only from the owner's real phone screenshots.
// Deterministic canvas scene (every frame is a pure function of its number), no text in the picture so one file
// serves all three languages. Encoded with every frame a keyframe so scrolling can scrub it in both directions.
//   bun scripts/film.mjs            (needs ffmpeg and Chrome; PW_CHANNEL defaults to chrome)
import { chromium } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const FPS = 24;
const FRAMES = 144; // 6 s
const [W, H] = [960, 720];
const STAGE = '#0c2418'; // must match --stage in src/index.css
const shotsFor = (os) => ['catalog', 'cart', 'payment'].map((n) => `data:image/png;base64,${readFileSync(`assets/phones/${os}-${n}.png`).toString('base64')}`);

const sceneFor = (shots) => `<canvas id="c" width="${W}" height="${H}"></canvas><script>
const ctx = document.getElementById('c').getContext('2d');
const imgs = ${JSON.stringify(shots)}.map((src) => Object.assign(new Image(), { src }));
window.ready = Promise.all(imgs.map((i) => i.decode()));
const clamp = (x) => Math.min(1, Math.max(0, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const mix = (a, b, k) => a + (b - a) * k;
// Keys are [frame, x centre, y top, height, opacity] per phone; in between, an eased blend.
const tracks = [
  [[0, 480, 70, 900, 1], [26, 480, 36, 820, 1], [44, 480, 36, 820, 1], [60, 70, 150, 560, .28], [92, -330, 150, 560, 0], [108, -330, 150, 560, 0], [132, 176, 66, 588, 1], [143, 176, 66, 588, 1]],
  [[0, 1180, 150, 560, 0], [44, 890, 150, 560, .28], [60, 480, 36, 820, 1], [92, 480, 36, 820, 1], [108, 70, 150, 560, .28], [132, 480, 66, 588, 1], [143, 480, 66, 588, 1]],
  [[0, 1500, 150, 560, 0], [60, 1180, 150, 560, 0], [92, 890, 150, 560, .28], [108, 480, 36, 820, 1], [120, 480, 36, 820, 1], [132, 784, 66, 588, 1], [143, 784, 66, 588, 1]],
];
const at = (keys, f) => {
  let i = keys.findIndex((k) => k[0] > f);
  if (i < 0) return keys.at(-1).slice(1);
  if (i === 0) return keys[0].slice(1);
  const a = keys[i - 1], b = keys[i], k = ease((f - a[0]) / (b[0] - a[0]));
  return [1, 2, 3, 4].map((n) => mix(a[n], b[n], k));
};
window.renderFrame = (f) => {
  ctx.globalAlpha = 1; ctx.fillStyle = '${STAGE}'; ctx.fillRect(0, 0, ${W}, ${H});
  ctx.imageSmoothingQuality = 'high';
  // the phone in focus is drawn last, on top
  tracks.map((t, i) => ({ i, v: at(t, f) })).sort((a, b) => a.v[3] - b.v[3]).forEach(({ i, v: [x, y, h, o] }) => {
    if (o <= 0.01) return;
    const w = h * imgs[i].naturalWidth / imgs[i].naturalHeight;
    ctx.globalAlpha = o; ctx.drawImage(imgs[i], x - w / 2, y, w, h);
  });
  return document.getElementById('c').toDataURL('image/png');
};
</script>`;

mkdirSync('public/film', { recursive: true });
mkdirSync('.impeccable/shots', { recursive: true });
for (const os of ['ios', 'android']) {
const dir = mkdtempSync(join(tmpdir(), 'idokon-film-'));
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || 'chrome' });
const page = await browser.newPage({ viewport: { width: W, height: H } });
await page.setContent(sceneFor(shotsFor(os)));
await page.evaluate(() => window.ready);
for (let f = 0; f < FRAMES; f++) {
  const url = await page.evaluate((n) => window.renderFrame(n), f);
  writeFileSync(join(dir, `${String(f).padStart(4, '0')}.png`), Buffer.from(url.split(',')[1], 'base64'));
}
await browser.close();

const ff = (args) => execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...args]);
const input = ['-framerate', String(FPS), '-i', join(dir, '%04d.png')];
for (const [name, width, crf] of [[`${os}-960`, 960, 27], [`${os}-640`, 640, 28]]) {
  ff([...input, '-vf', `scale=${width}:-2:flags=lanczos:out_color_matrix=bt709`, '-an', '-c:v', 'libx264', '-preset', 'veryslow', '-crf', String(crf), '-g', '1', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', `public/film/${name}.mp4`]);
}
// The poster is the last frame (all three steps side by side): the still shown before loading and with reduced motion.
ff(['-i', join(dir, `${String(FRAMES - 1).padStart(4, '0')}.png`), '-q:v', '70', `public/film/${os}-poster.webp`]);
for (const f of [`${os}-960.mp4`, `${os}-640.mp4`, `${os}-poster.webp`]) console.log(f, Math.round(statSync(`public/film/${f}`).size / 1024), 'KB');
// contact sheet of key beats, for review
ff([...input, '-vf', "select='eq(n,0)+eq(n,34)+eq(n,52)+eq(n,76)+eq(n,114)+eq(n,143)',scale=480:-1,tile=3x2:padding=6:color=white", '-frames:v', '1', `.impeccable/shots/film-sheet-${os}.png`]);
rmSync(dir, { recursive: true, force: true });
}
