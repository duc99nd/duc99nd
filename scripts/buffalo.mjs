// Draws a water buffalo that grazes the days with contributions.
// Calendar: node scripts/buffalo.mjs profile.json buffalo.svg
// Banner:   node scripts/buffalo.mjs --banner assets/banner.svg
import { readFileSync, writeFileSync } from 'node:fs';

const [input, output] = process.argv.slice(2);
const banner = input === '--banner';
const { days, total: sum } = banner ? { days: [], total: 0 } : JSON.parse(readFileSync(input, 'utf8'));

const CELL = 16, SPEED = 60, GRAZE = 0.85;
// The same panel and day colours as the dark theme of the website.
const PANEL = '#18211c', LINE = '#29352e', TEXT = '#e6ede8', SOFT = '#a3b1a8';
const LEVELS = ['#212c26', '#1c5c37', '#258049', '#38a962', '#6fe39a'];
const BLADES = ['', '#3fae69', '#52c680', '#72dd9b', '#b4f7cc'];
const level = (n) => (n > 15 ? 4 : n > 6 ? 3 : n > 2 ? 2 : n > 0 ? 1 : 0);
const weeks = Math.ceil(days.length / 7);
const right = banner ? 868 : weeks * CELL;

// Walk from left to right; inside a week, start at the nearer end.
const byWeek = Array.from({ length: weeks }, () => []);
days.forEach(([, count], i) => { if (count > 0) byWeek[Math.floor(i / 7)].push({ i, count, x: Math.floor(i / 7) * CELL + 15, y: (i % 7) * CELL + 12 }); });
let row = 3 * CELL + 12;
// On the banner, the grass is only decoration.
const meadow = [[150, 3], [262, 9], [300, 1], [418, 20], [540, 5], [580, 12], [700, 2], [790, 18]].map(([x, count]) => ({ x, count, y: 128 }));
const stops = banner ? meadow : byWeek.flatMap((week) => {
  if (!week.length) return [];
  if (Math.abs(week.at(-1).y - row) < Math.abs(week[0].y - row)) week.reverse();
  row = week.at(-1).y;
  return week;
});

let t = 0, at = { x: -30, y: stops[0]?.y ?? 60 };
const path = [{ t, ...at }];
for (const s of stops) {
  t += Math.hypot(s.x - at.x, s.y - at.y) / SPEED;
  s.from = t; t += GRAZE; s.to = t;
  path.push({ t: s.from, x: s.x, y: s.y }, { t: s.to, x: s.x, y: s.y });
  at = s;
}
t += (right + 90 - at.x) / SPEED;
path.push({ t, x: right + 90, y: at.y });
const total = t + 1.2;
const pc = (sec) => `${+((sec / total) * 100).toFixed(2)}%`;

const css = [];
css.push(`@keyframes go{${path.map((p) => `${pc(p.t)}{transform:translate(${+p.x.toFixed(1)}px,${p.y}px)}`).join('')}100%{transform:translate(${right + 90}px,${at.y}px)}}`);
const down = [`0%{transform:rotate(0)}`], still = [`0%{opacity:0}`], walk = [`0%{opacity:1}`];
for (const s of stops) {
  down.push(`${pc(s.from - 0.15)}{transform:rotate(0)}${pc(s.from + 0.2)}{transform:rotate(44deg)}${pc(s.from + 0.4)}{transform:rotate(38deg)}${pc(s.from + 0.6)}{transform:rotate(44deg)}${pc(s.to)}{transform:rotate(0)}`);
  still.push(`${pc(s.from)}{opacity:1}${pc(s.to)}{opacity:0}`);
  walk.push(`${pc(s.from)}{opacity:0}${pc(s.to)}{opacity:1}`);
}
css.push(`@keyframes head{${down.join('')}100%{transform:rotate(0)}}`);
css.push(`@keyframes still{${still.join('')}100%{opacity:0}}`, `@keyframes walk{${walk.join('')}100%{opacity:1}}`);

const cells = [], grass = [];
days.forEach(([, count], i) => {
  const x = Math.floor(i / 7) * CELL, y = (i % 7) * CELL;
  cells.push(`M${x + 2.5} ${y}h7a2.5 2.5 0 0 1 2.5 2.5v7a2.5 2.5 0 0 1-2.5 2.5h-7a2.5 2.5 0 0 1-2.5-2.5v-7a2.5 2.5 0 0 1 2.5-2.5z`);
});
stops.forEach((s, n) => {
  const l = level(s.count), h = 7 + l * 2.2, x = s.x - 15, y = s.y;
  const eaten = `${pc(s.from + 0.35)}{transform:none}${pc(s.from + 0.75)},${pc(total - 0.9)}{transform:scaleY(0)}`;
  css.push(`@keyframes g${n}{${eaten}}#g${n}{animation-name:g${n};transform-origin:${x + 6}px ${y}px}`);
  const blade = (bx, lean, k) => `M${bx - 1.3} ${y}Q${bx - 0.6} ${(y - h * k * 0.6).toFixed(1)} ${bx + lean} ${(y - h * k).toFixed(1)}Q${bx + 1.2} ${(y - h * k * 0.5).toFixed(1)} ${bx + 1.3} ${y}z`;
  const d = blade(x + 1.6, -1.8, 0.7) + blade(x + 4, -0.8, 0.95) + blade(x + 6.3, 0.6, 1.1) + blade(x + 8.4, 1.8, 0.85) + blade(x + 10.6, 2.6, 0.65);
  const top = y - 12;
  grass.push(`<g id="g${n}" class="g">${banner ? '' : `<rect x="${x}" y="${top}" width="12" height="12" rx="2.5" fill="${LEVELS[l]}"/>`}<path fill="${BLADES[l]}" d="${d}"/></g>`);
});

// The buffalo stands on y = 0 and its muzzle is above x = 0. The website draws the same shapes.
const HIDE = '#2d3431', DARK = '#1c211f', HOOF = '#8a948e', NOSE = '#a9918a', HORN = '#e3c68c', HORN2 = '#b7955a', RIM = '#dfe8e2', EYE = '#18211c';
const SHAPES = {
  tail: 'M-53.5 -25C-58 -23.5-58.5 -18-58 -13.5',
  tuft: 'M-58.6 -14.5C-60.8 -11-60.4 -7.5-58.2 -5.5C-56 -7.5-55.8 -11-57.3 -14.5z',
  body: 'M-55 -19.5C-55.5 -27-50.5 -30.8-43.5 -30.6C-37.5 -30.4-34 -31.6-28 -31.6C-20.5 -31.6-14 -28-13 -21.5C-12.5 -16-16 -12.5-21.5 -11C-29 -9-42 -9-48.5 -10.2C-53 -11.5-54.8 -14.5-55 -19.5z',
  belly: 'M-52.5 -14C-45 -11.5-28 -11.5-17 -14.5C-18.5 -12.4-20 -11.5-21.5 -11C-29 -9-42 -9-48.5 -10.2C-50.5 -10.9-51.8 -12.3-52.5 -14z',
  leg: 'M-4.6 -4C-4.8 2-2.9 4-2.7 11.5h5.4C2.8 5 4.9 2 4.6 -4z',
  hoof: 'M-2.8 10.6h5.6l.5 2.5q.1 .9-.8 .9h-5q-.9 0-.8-.9z',
  egret: 'M-49.5 -32.5C-46 -38.5-40.5 -38.5-38.8 -36.3C-37.5 -38.5-39.8 -40.5-38.6 -42.9C-37.6 -44.7-35 -44.3-34.8 -42.5C-35.5 -41.3-36.6 -41.5-36.7 -40.5C-36.4 -38.5-36 -35.5-38.5 -33.5C-41.5 -31.5-46 -32.7-49.5 -32.5z',
  egretLegs: 'M-43.5 -33.5v3.5M-41.5 -33.5v3.5',
  beak: 'M-35 -43.3l5 1.5-5.1 .5z',
  horn2: 'M-9.5 -27.5C-8 -33.5-11 -38.5-17.5 -41.5C-14.5 -37-14 -32-14.5 -27z',
  head: 'M-22 -27.5C-18.5 -31.5-11.5 -31.8-8 -28C-5.8 -25.5-4 -22-.8 -20.6C2.8 -19 3.4 -14.2 .8 -12C-1.8 -10-6 -10.4-9.5 -11.8C-14 -13-18.5 -13-22 -16z',
  nose: 'M-2.8 -21.7C-2.2 -21.2-1.5 -20.9-.8 -20.6C2.8 -19 3.4 -14.2 .8 -12C-1.2 -10.5-4 -10.4-6.7 -10.9C-4.2 -13.5-5.2 -18-2.8 -21.7z',
  mouth: 'M-6.2 -13.5Q-3.8 -12-1 -12.9',
  ear: 'M-14.8 -24.5C-19 -27.5-24.5 -26.5-27 -22.5C-23.5 -19.5-18 -19.3-14.3 -21.8z',
  earIn: 'M-16.5 -23.7C-19.5 -25.2-22.8 -24.7-24.6 -22.6C-22 -21.2-18.8 -21.2-16.5 -22.4z',
  horn: 'M-11.3 -26.8C-11.5 -33.5-17.5 -38.3-28.5 -37.8C-22.5 -35.8-18.5 -31.5-17.6 -26.3Q-14.5 -24.9-11.3 -26.8z',
  rings: 'M-12.3 -30.3Q-15.3 -30.7-17.9 -28.9M-14 -33.2Q-17 -33-19.2 -31',
  collar: 'M-23.5 -30.8Q-17.5 -22-20.5 -11.5',
};
const shape = (name, fill) => `<path fill="${fill}" d="${SHAPES[name]}"/>`;
const line = (name, color, width) => `<path fill="none" stroke="${color}" stroke-width="${width}" d="${SHAPES[name]}"/>`;
// `rim` paints the same body in one light colour with a thick edge, so that the black buffalo stays visible on the dark panel.
const parts = (rim) => {
  const hide = rim ? RIM : HIDE, dark = rim ? RIM : DARK, hoof = rim ? RIM : HOOF;
  const leg = (x, fill, cls) => `<g transform="translate(${x} -14)"><g${cls && ` class="${cls}"`}>${shape('leg', fill)}${shape('hoof', hoof)}</g></g>`;
  const legs = (a, b) => leg(-42, dark, a) + leg(-20.5, dark, b) + leg(-48.5, hide, b) + leg(-26.5, hide, a);
  return `<g class="tail">${line('tail', hide, rim ? 4.2 : 2)}${shape('tuft', dark)}</g><g class="walk">${legs('a', 'b')}</g><g class="still">${legs('', '')}</g>${shape('body', hide)}`;
};
const buffalo = `<g class="go" stroke-linecap="round" stroke-linejoin="round">
<ellipse cx="-34" cy="0" rx="25" ry="2.4" fill="#0b100d" opacity=".5"/>
<g stroke="${RIM}" stroke-width="2.2">${parts(true)}<g class="head">${['horn2', 'head', 'ear', 'horn'].map((name) => shape(name, RIM)).join('')}</g></g>
${parts(false)}${shape('belly', DARK)}
<g class="egret">${line('egretLegs', '#e9a92f', 1)}${shape('egret', '#fff')}${shape('beak', '#e9a92f')}<circle cx="-36.7" cy="-42.7" r=".6" fill="${EYE}"/></g>
<g class="head">${shape('horn2', HORN2)}${shape('head', HIDE)}${shape('nose', NOSE)}${line('mouth', DARK, 0.8)}<circle cx=".3" cy="-17.3" r=".9" fill="${DARK}"/>
${shape('ear', DARK)}${shape('earIn', NOSE)}${shape('horn', HORN)}${line('rings', HORN2, 0.8)}
<circle cx="-9" cy="-22.3" r="2.3" fill="#fff"/><circle cx="-8.6" cy="-22.2" r="1.5" fill="${EYE}"/><circle cx="-8.1" cy="-22.8" r=".5" fill="#fff"/></g></g>`;

const box = banner ? [-16, -48, 900, 198] : [-20, -54, right + 36, 224];
const end = box[0] + box[2] - 20;
const caption = `<path stroke="${LINE}" d="M0 128.500H${end}"/><g font-family="Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif" font-size="13"><text x="0" y="153" fill="${SOFT}">${sum} contributions in the last year</text><text x="${end}" y="153" fill="${TEXT}" font-weight="600" text-anchor="end">${stops.length} days to graze</text></g>`;
// "Trinh Van Duc" in Inter, as outlines, because an SVG in a README cannot load a font.
const NAME = 'M234.5 60.6L218.3 60.6L218.3 52.7L260.0 52.7L260.0 60.6L243.9 60.6L243.9 105.0L234.5 105.0L234.5 60.6ZM274.8 105.0L265.6 105.0L265.6 65.7L274.5 65.7L274.5 72.3L274.9 72.3Q276.0 68.9 278.6 67.0Q281.2 65.2 284.6 65.2L284.6 65.2Q285.4 65.2 286.3 65.3Q287.3 65.3 288.0 65.4L288.0 65.4L288.0 73.9Q287.4 73.7 286.1 73.5Q284.9 73.4 283.6 73.4L283.6 73.4Q281.1 73.4 279.1 74.5Q277.1 75.6 275.9 77.5Q274.8 79.4 274.8 81.9L274.8 81.9L274.8 105.0ZM301.2 105.0L292.1 105.0L292.1 65.7L301.2 65.7L301.2 105.0ZM296.6 60.2L296.6 60.2Q294.4 60.2 292.9 58.7Q291.3 57.2 291.3 55.2L291.3 55.2Q291.3 53.1 292.9 51.6Q294.4 50.2 296.6 50.2L296.6 50.2Q298.8 50.2 300.4 51.6Q302.0 53.1 302.0 55.1L302.0 55.1Q302.0 57.2 300.4 58.7Q298.8 60.2 296.6 60.2ZM317.9 82.0L317.9 82.0L317.9 105.0L308.7 105.0L308.7 65.7L317.4 65.7L317.5 75.4L316.8 75.4Q318.4 70.3 321.6 67.8Q324.8 65.2 329.7 65.2L329.7 65.2Q333.7 65.2 336.7 67.0Q339.7 68.7 341.4 72.0Q343.1 75.3 343.1 80.0L343.1 80.0L343.1 105.0L333.9 105.0L333.9 81.4Q333.9 77.5 331.9 75.3Q329.9 73.0 326.3 73.0L326.3 73.0Q323.9 73.0 322.0 74.1Q320.1 75.1 319.0 77.1Q317.9 79.2 317.9 82.0ZM359.8 82.0L359.8 82.0L359.8 105.0L350.6 105.0L350.6 52.7L359.6 52.7L359.6 75.4L358.7 75.4Q360.3 70.3 363.5 67.8Q366.7 65.2 371.5 65.2L371.5 65.2Q375.6 65.2 378.6 67.0Q381.7 68.7 383.3 72.0Q385.0 75.3 385.0 80.0L385.0 80.0L385.0 105.0L375.8 105.0L375.8 81.4Q375.8 77.5 373.8 75.3Q371.8 73.0 368.2 73.0L368.2 73.0Q365.7 73.0 363.8 74.1Q361.9 75.1 360.9 77.1Q359.8 79.2 359.8 82.0ZM436.0 105.0L424.1 105.0L405.4 52.7L415.7 52.7L425.0 79.9Q426.3 83.9 427.8 89.3Q429.3 94.6 431.1 101.3L431.1 101.3L429.1 101.3Q430.9 94.5 432.4 89.2Q433.8 83.9 435.1 79.9L435.1 79.9L444.1 52.7L454.3 52.7L436.0 105.0ZM469.7 105.8L469.7 105.8Q466.0 105.8 463.0 104.5Q460.0 103.1 458.3 100.5Q456.6 97.9 456.6 94.0L456.6 94.0Q456.6 90.7 457.8 88.5Q459.1 86.3 461.2 85.0Q463.3 83.7 466.0 83.0Q468.7 82.4 471.6 82.1L471.6 82.1Q475.0 81.7 477.1 81.4Q479.3 81.1 480.3 80.5Q481.3 79.9 481.3 78.5L481.3 78.5L481.3 78.4Q481.3 76.4 480.5 75.1Q479.7 73.7 478.2 73.0Q476.7 72.3 474.4 72.3L474.4 72.3Q472.1 72.3 470.4 73.0Q468.8 73.7 467.7 74.8Q466.7 75.9 466.2 77.2L466.2 77.2L457.7 75.5Q458.9 72.0 461.3 69.8Q463.7 67.5 467.1 66.4Q470.4 65.2 474.4 65.2L474.4 65.2Q477.1 65.2 480.0 65.9Q482.8 66.5 485.2 68.1Q487.5 69.6 489.0 72.2Q490.4 74.8 490.4 78.8L490.4 78.8L490.4 105.0L481.6 105.0L481.6 99.6L481.3 99.6Q480.4 101.3 478.9 102.7Q477.4 104.1 475.1 105.0Q472.8 105.8 469.7 105.8ZM472.1 99.1L472.1 99.1Q474.9 99.1 477.0 97.9Q479.0 96.8 480.2 95.0Q481.3 93.1 481.3 90.9L481.3 90.9L481.3 86.3Q480.9 86.6 479.8 87.0Q478.7 87.3 477.4 87.5Q476.1 87.8 474.8 87.9Q473.5 88.1 472.6 88.2L472.6 88.2Q470.6 88.5 469.0 89.1Q467.3 89.8 466.4 90.9Q465.4 92.1 465.4 93.9L465.4 93.9Q465.4 95.6 466.3 96.7Q467.2 97.9 468.7 98.5Q470.1 99.1 472.1 99.1ZM507.1 82.0L507.1 82.0L507.1 105.0L497.9 105.0L497.9 65.7L506.6 65.7L506.7 75.4L506.0 75.4Q507.6 70.3 510.8 67.8Q514.0 65.2 518.9 65.2L518.9 65.2Q522.9 65.2 525.9 67.0Q528.9 68.7 530.6 72.0Q532.3 75.3 532.3 80.0L532.3 80.0L532.3 105.0L523.1 105.0L523.1 81.4Q523.1 77.5 521.1 75.3Q519.1 73.0 515.5 73.0L515.5 73.0Q513.1 73.0 511.2 74.1Q509.3 75.1 508.2 77.1Q507.1 79.2 507.1 82.0ZM574.0 105.0L574.0 105.0L560.7 105.0L560.7 96.9L573.5 96.9Q579.0 96.9 582.7 94.9Q586.3 92.9 588.2 88.8Q590.1 84.8 590.1 78.8L590.1 78.8Q590.1 72.8 588.2 68.8Q586.3 64.8 582.7 62.8Q579.1 60.8 573.7 60.8L573.7 60.8L560.4 60.8L560.4 52.7L574.3 52.7Q582.1 52.7 587.7 55.8Q593.3 58.9 596.3 64.8Q599.3 70.7 599.3 78.8L599.3 78.8Q599.3 87.0 596.3 92.9Q593.3 98.7 587.6 101.9Q581.9 105.0 574.0 105.0ZM556.2 52.7L565.6 52.7L565.6 105.0L556.2 105.0L556.2 52.7ZM619.1 105.5L619.1 105.5Q615.1 105.5 612.0 103.8Q609.0 102.1 607.3 98.8Q605.6 95.4 605.6 90.7L605.6 90.7L605.6 65.7L614.8 65.7L614.8 89.3Q614.8 93.3 616.8 95.5Q618.9 97.8 622.5 97.8L622.5 97.8Q624.9 97.8 626.8 96.7Q628.7 95.6 629.8 93.6Q630.9 91.6 630.9 88.8L630.9 88.8L630.9 65.7L640.0 65.7L640.0 105.0L631.3 105.0L631.2 95.3L631.9 95.3Q630.3 100.5 627.1 103.0Q623.8 105.5 619.1 105.5ZM664.6 105.8L664.6 105.8Q658.9 105.8 654.7 103.3Q650.5 100.7 648.2 96.2Q645.9 91.6 645.9 85.6L645.9 85.6Q645.9 79.5 648.2 74.9Q650.5 70.3 654.7 67.8Q658.9 65.2 664.6 65.2L664.6 65.2Q667.9 65.2 670.7 66.1Q673.5 66.9 675.7 68.5Q677.9 70.1 679.4 72.4Q680.9 74.7 681.6 77.6L681.6 77.6L673.0 79.4Q672.6 77.9 671.9 76.6Q671.2 75.4 670.1 74.5Q669.1 73.6 667.7 73.1Q666.3 72.7 664.7 72.7L664.7 72.7Q661.5 72.7 659.4 74.4Q657.3 76.1 656.2 79.0Q655.2 81.9 655.2 85.6L655.2 85.6Q655.2 89.2 656.2 92.1Q657.3 95.0 659.4 96.7Q661.5 98.4 664.7 98.4L664.7 98.4Q666.4 98.4 667.8 97.9Q669.2 97.4 670.2 96.5Q671.3 95.6 672.0 94.3Q672.8 93.0 673.1 91.4L673.1 91.4L681.7 93.2Q681.0 96.2 679.5 98.5Q678.1 100.8 675.8 102.5Q673.6 104.1 670.8 105.0Q667.9 105.8 664.6 105.8Z';
const title = `<path fill="${TEXT}" transform="translate(-16 -58)" d="${NAME}"/>`;
const label = banner ? 'Trinh Van Duc, with a water buffalo walking below the name' : 'A water buffalo with an egret on its back, grazing on the days with contributions';
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box.join(' ')}" role="img" aria-label="${label}"><style>
.g{animation:0s linear infinite;animation-duration:${total.toFixed(2)}s}
.go{animation:go ${total.toFixed(2)}s linear infinite}
.head{animation:head ${total.toFixed(2)}s linear infinite;transform-origin:-18px -21px}
.still{opacity:0;animation:still ${total.toFixed(2)}s step-end infinite}.walk{animation:walk ${total.toFixed(2)}s step-end infinite}
.a,.b{transform-origin:0 0}.a{animation:leg .7s ease-in-out infinite alternate}.b{animation:leg .7s ease-in-out -.7s infinite alternate}
.tail{animation:tail 1.1s ease-in-out infinite alternate;transform-origin:-53.5px -25px}
.egret{animation:bob .7s ease-in-out infinite alternate}
@keyframes leg{from{transform:rotate(-17deg)}to{transform:rotate(17deg)}}
@keyframes tail{from{transform:rotate(-8deg)}to{transform:rotate(20deg)}}
@keyframes bob{to{transform:translateY(-.7px)}}
${css.join('\n')}
@media(prefers-reduced-motion:reduce){*{animation:none!important}.go{transform:translate(${Math.round(right / 2)}px,${banner ? 128 : 76}px)}}
</style><defs><clipPath id="f"><rect x="${box[0] + 1}" y="${box[1] + 1}" width="${box[2] - 2}" height="${box[3] - 2}" rx="15"/></clipPath></defs><rect x="${box[0] + 0.5}" y="${box[1] + 0.5}" width="${box[2] - 1}" height="${box[3] - 1}" rx="15.500" fill="${PANEL}" stroke="${LINE}"/><g clip-path="url(#f)"><path fill="${LEVELS[0]}" d="${cells.join('')}"/>${grass.join('')}${buffalo}</g>${banner ? title : caption}</svg>
`.replace(/(\.\d*?[1-9])0+(?=[^\d])/g, '$1');
writeFileSync(output, svg);
console.log(`${stops.length} days, ${total.toFixed(1)} s, ${(svg.length / 1024).toFixed(1)} KB`);
