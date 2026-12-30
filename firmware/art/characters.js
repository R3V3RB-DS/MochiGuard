// MoonCake's starters, drawn as SVG on a 200 by 200 sheet. tools/make_art.py turns them into src/art_data.h.
// H is the hair colour and G the glow colour. Both are filled in on the board, so one picture serves every icing and power.
'use strict';
const INK = '#2b1730';
const path = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
const line = (d, w = 3, c = INK, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const shape = (d, fill, w = 3) => `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const oval = (x, y, a, b, fill, extra = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${fill}" ${extra}/>`;
const flip = s => `<g transform="translate(200 0) scale(-1 1)">${s}</g>`;
const both = s => s + flip(s);
let clips = 0;
// Cel shading: draws a shape, then shadow and light inside it, then its outline again on top.
function cel(d, fill, inside = '', w = 3, edge = d + 'Z') {
  const id = 'c' + clips++;
  return `<clipPath id="${id}"><path d="${d}"/></clipPath>${path(d, fill)}<g clip-path="url(#${id})">${inside}</g>${line(edge, w)}`;
}
const TIP = 'rgba(134,44,255,.62)', SHADE = 'rgba(40,10,60,.26)', LIGHT = 'rgba(255,255,255,.38)';
const star = (x, y, r, fill = '#fff') => path(`M${x} ${y - r}Q${x + r * .14} ${y - r * .14} ${x + r} ${y}Q${x + r * .14} ${y + r * .14} ${x} ${y + r}Q${x - r * .14} ${y + r * .14} ${x - r} ${y}Q${x - r * .14} ${y - r * .14} ${x} ${y - r}Z`, fill);
const moon = (x, y, r, fill, turn = 0) => `<path transform="translate(${x} ${y}) rotate(${turn}) scale(${r / 10})" d="M4 -9A10 10 0 1 0 9 4A8 8 0 0 1 4 -9Z" fill="${fill}"/>`;

const WHO = {
  knight: {skin: '#ffdcc2', shade: '#e3a594', blush: '#ff8aa0', cloth: '#3a4be0', cloth2: '#221c66', trim: '#a86bff', soft: '#efe8ff'},
  mochi: {skin: '#fff0e4', shade: '#f0c4bd', blush: '#ff8fa6', cloth: '#1f8f74', cloth2: '#114c4d', trim: '#ff8a4a', soft: '#fffaf2'},
  eclipse: {skin: '#f9cf9c', shade: '#e8a877', blush: '#ff8f7a'},
  boba: {skin: '#c98d64', shade: '#a4654a', blush: '#f0705a', cloth: '#6d3bc9', cloth2: '#3b1f7c', trim: '#ffcf6b', soft: '#f3e6ff'},
};

const HEAD = 'M56 84C54 58 74 42 100 42C126 42 146 58 144 84C144 103 131 117 112 124C104 127 96 127 88 124C69 117 56 103 56 84';

function head(c) {
  return cel(HEAD, c.skin, path('M50 60C70 76 130 76 150 60L150 40L50 40Z', c.shade) + path('M144 78C140 104 122 120 96 127L150 130Z', c.shade, 'opacity=".55"')) ;
}
function ear(c) { return both(cel('M59 84C49 78 45 88 50 97C54 104 61 104 63 98', c.skin, path('M52 90Q58 88 60 98L52 104Z', c.shade))); }

// ---- hair ----
const HAIR = {
  knight: {  // windswept spikes, blue with violet tips
    back: st => st < 2 ? cel('M52 100C42 92 38 84 34 78C42 78 46 74 47 68C40 60 38 52 38 44C46 50 52 50 56 47C60 34 68 26 80 22C82 28 86 30 90 29C98 18 110 14 122 14C120 20 122 24 126 26C136 26 144 30 150 38C146 40 146 44 149 48C156 54 160 62 162 70C156 70 153 74 153 78C158 84 160 88 164 92C158 94 154 96 148 100Z', 'H', path('M30 74Q100 96 170 74L170 110L30 110Z', TIP))
      : cel('M50 106C40 100 30 94 20 92C30 88 37 82 38 75C28 68 22 58 20 46C30 54 40 56 47 53C44 38 50 22 64 10C66 20 71 25 78 25C84 12 98 0 118 -4C115 5 117 12 123 15C134 8 146 8 158 12C151 19 150 27 153 34C164 38 174 46 180 58C171 57 164 60 161 66C167 76 175 84 186 90C174 92 162 98 150 106Z', 'H', path('M16 80Q100 104 190 78L190 120L10 120Z', TIP) + path('M16 40L42 56L36 78L10 96ZM184 52L158 64L164 84L190 98Z', TIP) + path('M118 -6L104 8L124 18Z', TIP) + path('M62 8L58 34L80 28Z', TIP)),
    front: st => {
      const bangs = 'M54 93C44 76 47 58 58 47C54 41 52 35 53 28C60 33 67 34 73 32C79 22 90 15 103 13C101 19 103 24 108 26C119 20 131 21 142 28C137 32 136 38 139 44C153 56 156 76 146 93C145 84 142 77 137 70C136 79 133 85 127 89C128 80 125 73 120 66C117 77 111 84 102 89C105 80 104 72 100 64C95 76 87 84 76 88C79 81 79 75 77 69C70 76 63 81 57 83C55 86 54 89 54 93';
      return cel(bangs, 'H', path('M50 76C80 62 124 62 152 76L150 100L50 100Z', TIP) + path('M50 70C76 54 126 54 152 70L152 76C124 62 78 62 50 78Z', SHADE, 'opacity=".45"') + path('M64 56C74 42 98 36 118 40C100 44 84 50 74 62C69 63 64 61 64 56Z', LIGHT) + path('M126 44C135 48 140 54 144 63C137 57 131 54 124 51Z', LIGHT), 3, bangs)
        + (st < 2 ? '' : line('M98 34C95 42 96 52 100 62M120 36C122 44 122 54 120 64', 2.2));
    },
  },
  mochi: {  // soft bob with big fox ears
    back: st => both(cel('M66 52C52 38 46 18 50 4C66 8 82 20 90 38', 'H', path('M70 46C60 36 55 24 56 13C66 18 75 27 80 39Z', '#ffb9b0') + path('M50 4L64 10L52 22Z', '#4a2a44')))
      + cel('M50 108C34 88 36 48 64 34C84 22 116 22 136 34C164 48 166 88 150 108C156 112 160 112 164 110C158 122 144 124 136 116L64 116C56 124 42 122 36 110C40 112 44 112 50 108', 'H', path('M30 96Q100 60 170 96L170 130L30 130Z', SHADE)),
    front: st => cel('M53 98C44 74 50 48 72 38C90 28 114 28 130 38C150 48 156 74 147 98C144 90 142 82 140 74C138 78 134 81 130 82C130 75 128 69 124 64C121 74 115 80 107 83C108 75 106 68 102 62C97 73 90 80 80 83C82 77 82 71 80 66C74 74 68 79 61 81C58 86 55 92 53 98', 'H',
      path('M56 84C76 66 124 66 146 84L150 100L50 100Z', SHADE, 'opacity=".55"') + path('M66 56C78 42 100 38 116 42C98 46 84 52 74 64C70 64 66 62 66 56Z', LIGHT) + path('M124 46C133 51 138 57 141 66C135 60 130 57 122 54Z', LIGHT), 3, 'M147 98C144 90 142 82 140 74C138 78 134 81 130 82C130 75 128 69 124 64C121 74 115 80 107 83C108 75 106 68 102 62C97 73 90 80 80 83C82 77 82 71 80 66C74 74 68 79 61 81C58 86 55 92 53 98') + line('M100 33C98 40 99 48 102 56', 2.2)
      + (st >= 2 ? `<g>${cel('M128 52L146 44L150 56L134 62', c0('mochi').trim, '', 2.4)}${oval(140, 53, 4, 4, '#fff')}</g>` : ''),
  },
  boba: {  // twin buns like tapioca pearls and a long fringe
    back: st => both(cel('M44 44A17 17 0 1 1 78 34A17 17 0 1 1 44 44', 'H', path('M40 46Q62 60 82 40L82 70L40 70Z', SHADE) + oval(56, 28, 6, 4, LIGHT, 'transform="rotate(-30 56 28)"')))
      + (st >= 2 ? both(cel('M56 76C42 92 38 122 46 146C50 142 53 138 54 134C56 140 60 144 65 146C60 128 62 110 68 98', 'H', path('M54 80L70 100L64 150L52 150Z', SHADE))) : both(cel('M56 78C46 92 46 108 54 118C58 114 62 108 66 104', 'H', path('M56 90L70 100L60 120Z', SHADE))))
      + cel('M50 96C40 66 58 34 100 33C142 34 160 66 150 96C140 80 60 80 50 96', 'H', path('M44 70Q100 90 156 70L156 100L44 100Z', SHADE)),
    front: st => cel('M53 94C46 62 66 38 100 38C134 38 154 62 147 94C145 86 142 80 138 75C137 81 134 85 131 87C131 80 129 74 125 69L122 80C120 76 118 71 115 67L109 82C107 76 104 70 99 66L92 82C90 76 88 71 85 68L78 82C76 77 75 74 74 70C68 74 66 80 66 87C60 84 57 82 57 80C55 84 54 88 53 94', 'H',
      path('M50 88C74 68 126 68 150 88L150 100L50 100Z', SHADE, 'opacity=".55"') + path('M66 62C78 46 104 42 124 50C104 50 86 56 74 68C68 70 65 67 66 62Z', LIGHT), 3, 'M147 94C145 86 142 80 138 75C137 81 134 85 131 87C131 80 129 74 125 69L122 80C120 76 118 71 115 67L109 82C107 76 104 70 99 66L92 82C90 76 88 71 85 68L78 82C76 77 75 74 74 70C68 74 66 80 66 87C60 84 57 82 57 80C55 84 54 88 53 94'),
  },
};
function c0(k) { return WHO[k]; }
// Hair standing up and glowing, for the super forms.
const SUPER = {
  back: () => cel('M46 98C36 84 30 74 20 68C32 68 38 66 42 60C32 50 28 38 28 22C38 32 46 36 55 36C54 22 60 8 72 -4C74 10 80 18 88 21C92 10 98 2 106 -8C110 4 114 14 116 22C126 16 132 6 136 -4C142 10 146 24 145 37C154 36 162 30 170 20C172 38 168 50 160 60C166 66 172 68 182 68C170 76 162 86 154 98Z', 'G', path('M0 -20H200V120H0Z', SHADE)),
  front: () => cel('M54 90C46 74 48 58 58 47C52 47 48 46 44 43C56 42 64 36 68 25C74 31 80 32 86 30C90 24 92 18 92 10C100 16 105 22 107 30C115 29 122 24 127 15C130 25 131 33 130 40C139 40 147 37 154 31C152 43 148 52 143 58C148 68 149 79 146 90C142 80 137 73 130 67C129 75 126 80 121 83C120 75 116 68 110 64C108 74 103 80 96 84C96 77 94 70 90 65C85 75 77 80 68 82C71 77 72 72 71 68C62 74 57 81 54 90', 'G',
    path('M56 82C78 64 122 64 146 82L150 100L50 100Z', SHADE, 'opacity=".6"') + path('M66 60C72 46 84 40 96 38C88 46 82 54 78 64Z', 'rgba(255,255,255,.6)') + path('M106 54C110 42 118 40 126 44C120 50 118 56 118 66Z', 'rgba(255,255,255,.6)')),
};

// ---- bodies ----
const BABY = {
  knight: c => cel('M46 128C46 112 154 112 154 128C156 164 134 188 100 188C66 188 44 164 46 128', '#8f7bf0', path('M150 120C150 160 126 184 84 186L160 196Z', 'rgba(40,10,90,.34)') + star(72, 152, 10, '#cfe0ff') + star(124, 164, 12, '#cfe0ff') + star(102, 144, 6, '#cfe0ff') + star(88, 174, 6, '#cfe0ff'))
    + shape('M46 128L58 116L68 132L82 118L94 134L108 118L120 133L134 117L144 131L154 128C150 142 50 142 46 128Z', '#d9ccff', 3) + both(oval(74, 128, 9, 7, c.skin, `stroke="${INK}" stroke-width="3"`)),
  mochi: c => cel('M42 142C42 118 70 112 100 112C130 112 158 118 158 142C160 170 138 186 100 186C62 186 40 170 42 142', '#fff6ee', path('M156 130C152 160 120 178 60 176L100 200L170 190Z', 'rgba(255,120,140,.28)') + oval(74, 134, 14, 5, '#fff'))
    + shape('M36 160C52 150 74 162 100 162C126 162 148 150 164 160C160 182 136 192 100 192C64 192 40 182 36 160Z', '#4fae68', 3) + line('M62 164Q68 176 66 186M100 163V190M138 164Q132 176 134 186', 2.2, '#2b7a49') + both(oval(76, 128, 9, 7, c.skin, `stroke="${INK}" stroke-width="3"`)),
  boba: c => cel('M52 126L60 182C62 192 138 192 140 182L148 126', 'rgba(222,186,150,1)', path('M130 120L124 196L160 196L160 120Z', 'rgba(80,30,40,.22)') + path('M62 130L68 180L76 180L72 130Z', LIGHT) + [[78, 178], [96, 182], [114, 178], [130, 180], [86, 166], [106, 168], [124, 166]].map(([x, y]) => oval(x, y, 7, 7, '#4a2233') + oval(x - 2, y - 2, 2, 2, '#a06a78')).join(''))
    + shape('M46 122C46 114 154 114 154 122C154 132 46 132 46 122Z', '#f6eaff', 3) + both(oval(76, 124, 9, 7, c.skin, `stroke="${INK}" stroke-width="3"`)) + `<g transform="rotate(14 150 80)">${shape('M150 44H160V118H150Z', 'G', 3)}</g>`,
};
const boots = (c, st, col) => both(cel('M82 166L96 166L97 181C98 189 78 190 74 187C72 183 76 178 82 176', st >= 3 ? col : '#ffffff', path('M90 160L100 160L100 192L84 192Z', SHADE), 2.8) + line('M75 187Q86 190 97 187', 3.4, 'G'));
const legs = c => both(shape('M82 150L98 150L97 170L83 170Z', c.cloth2, 2.8));
const sleeve = (c, hx, hy, col, glove) => cel(`M80 128C70 130 ${hx + 2} ${hy - 14} ${hx - 5} ${hy - 4}L${hx + 7} ${hy + 6}C${hx + 14} ${hy - 2} 80 146 86 142`, col, '', 2.8) + cel(`M${hx - 8} ${hy + 2}C${hx - 8} ${hy - 10} ${hx + 9} ${hy - 10} ${hx + 9} ${hy + 2}C${hx + 9} ${hy + 12} ${hx - 8} ${hy + 12} ${hx - 8} ${hy + 2}`, glove, path(`M${hx} ${hy + 14}L${hx + 12} ${hy - 6}L${hx + 12} ${hy + 14}Z`, SHADE), 2.8);
const torso = (c, col, extra) => cel('M82 122C90 128 110 128 118 122C122 134 122 146 120 158C108 164 92 164 80 158C78 146 78 134 82 122', col, path('M108 120L126 120L126 170L104 170Z', SHADE) + extra);
const cape = (col, dark, w = 0) => cel(`M82 124C66 136 ${52 - w} 160 ${46 - w} 182C${58 - w} 178 66 184 76 188C86 182 96 186 104 190C112 184 124 186 134 186C140 180 ${146 + w} 180 ${156 + w} 182C${148 + w} 160 134 136 118 124`, col, path(`M100 130L70 200L30 200Z`, dark, 'opacity=".0"') + path('M96 128C90 150 84 170 82 196L60 196C66 170 76 146 88 128ZM120 130C124 150 130 170 136 194L118 194C116 170 112 150 108 130Z', dark, 'opacity=".45"'));
const wings = () => shape('M100 6A74 74 0 1 0 174 92A62 62 0 1 1 100 6Z', '#fff3c4', 2.6) + both([0, 1, 2, 3].map(i => shape(`M88 ${128 + i * 6}C${58 - i * 2} ${112 + i * 14} ${26 + i * 4} ${92 + i * 20} ${-2 + i * 10} ${62 + i * 28}C${2 + i * 9} ${100 + i * 21} ${40 + i * 4} ${132 + i * 12} 86 ${144 + i * 6}Z`, i % 2 ? '#ffffff' : 'G', 2.4)).reverse().join(''));

const plates = st => st >= 5 ? '#fbf8ff' : '#dcdcfa';
const bolt = (x, y, r, fill) => `<path transform="translate(${x} ${y}) scale(${r / 10})" d="M3 -11L-7 2H-1L-3 11L7 -3H1Z" fill="${fill}" stroke="${INK}" stroke-width="${18 / r}" stroke-linejoin="round"/>`;
const GEAR = {
  knight: {
    behind: (c, st) => (st >= 6 ? wings() : '') + (st >= 4 ? cape('#7a3df0', '#2c0d6e', st >= 5 ? 6 : 0) : st >= 2 ? cel('M84 124C62 126 44 136 26 130C34 142 50 150 62 146C52 154 44 158 36 158C54 166 76 156 88 138', '#9a5cff', path('M30 140L90 130L60 170Z', SHADE), 2.8) : ''),
    body: (c, st) => {
      const plate = plates(st), cl = st >= 2 ? c.cloth2 : '#7c5cf0';
      return legs(c) + boots(c, st, st >= 3 ? plate : '#fff') + torso(c, cl, st >= 3 ? path('M78 118H122V136C112 150 88 150 78 136Z', plate) + path('M78 152H124V160H78Z', c.trim) + path('M78 160H124V168H78Z', c.cloth) : path('M97 124H103V164H97Z', LIGHT))
        + (st >= 3 ? shape('M100 128L109 137L100 149L91 137Z', 'G', 2.4) : bolt(100, 143, 9, 'G'));
    },
    arms: (c, st) => {
      const plate = plates(st), cl = st >= 2 ? c.cloth : '#7c5cf0', long = st >= 4;
      const sword = st < 2 ? '' : st === 2 ? `<g transform="rotate(-24 58 150)">${shape('M55 98L58 90L61 98V140H55Z', 'G', 2.8)}${shape('M46 138H70V145H46Z', c.trim, 2.8)}${shape('M55 145H61V158H55Z', c.cloth2, 2.6)}</g>`
        : `<g transform="rotate(-26 57 150)">${shape(`M49 ${long ? 80 : 92}L58 ${long ? 52 : 70}L67 ${long ? 80 : 92}V120L63 126L66 138H50L53 126L49 120Z`, 'G', 2.8)}${path(`M57 ${long ? 62 : 80}L61 ${long ? 80 : 92}V136H57Z`, '#fff')}${shape('M38 132C46 142 70 142 78 132L74 146H42Z', c.trim, 2.8)}${shape('M54 146H62V161H54Z', c.cloth2, 2.6)}${oval(58, 163, 4, 4, 'G', `stroke="${INK}" stroke-width="2.2"`)}</g>`;
      const s = long ? 1.14 : .94, shield = st < 3 ? '' : `<g transform="translate(146 150) scale(${s})">${cel('M0 -26L10 -18L24 -20C25 4 16 20 0 30C-16 20 -25 4 -24 -20L-10 -18Z', plate, '', 3)}${cel('M0 -17L8 -11L17 -12C17 4 11 15 0 22C-11 15 -17 4 -17 -12L-8 -11Z', c.cloth, path('M0 -20L20 -20L20 24L0 24Z', TIP), 2)}${bolt(0, 2, 13, 'G')}</g>`;
      return sword + sleeve(c, 58, 152, cl, st >= 3 ? plate : c.skin) + flip(sleeve(c, st >= 3 ? 58 : 56, 154, cl, st >= 3 ? plate : c.skin)) + shield
        + (st >= 3 ? both(cel(`M86 124C74 ${long ? 110 : 116} 58 ${long ? 112 : 118} 52 ${long ? 124 : 128}C56 ${long ? 130 : 131} 58 ${long ? 136 : 134} 60 ${long ? 141 : 138}C68 140 80 138 86 134`, plate, path('M54 132Q74 126 88 134L86 142L56 142Z', 'rgba(110,60,230,.42)'), 2.8)) : '') + (st === 2 ? cel('M78 122C90 132 110 132 122 122C126 130 120 138 100 138C80 138 74 130 78 122', '#9a5cff', path('M76 132H126V142H76Z', SHADE), 2.8) : '');
    },
    top: (c, st) => {
      // A headset for listening to the air, which grows into a winged helmet.
      const cup = (w = '') => both(w + cel('M58 82C46 78 40 86 41 97C42 108 48 113 58 110Z', c.cloth2, path('M40 98L60 98L60 114L40 114Z', SHADE), 2.8) + oval(48, 96, 4.4, 7.5, 'G', `stroke="${INK}" stroke-width="2.2"`));
      if (st < 2) return '';
      if (st === 2) return line('M50 82C48 44 72 25 100 25C128 25 152 44 150 82', 8.4) + line('M50 82C48 44 72 25 100 25C128 25 152 44 150 82', 3.6, c.trim) + cup() + line('M152 84L166 60', 3.2) + oval(167, 57, 4, 4, 'G', `stroke="${INK}" stroke-width="2.4"`);
      const wing = st >= 4 ? shape(st >= 5 ? 'M52 88C36 78 20 56 16 30C32 42 48 54 60 72Z' : 'M52 88C38 80 26 62 22 42C36 50 50 58 60 74Z', '#fff', 2.8) + shape(st >= 5 ? 'M50 96C34 92 18 80 10 62C26 68 44 74 56 84Z' : 'M50 96C38 92 26 82 20 68C32 72 46 76 56 84Z', '#cdbcff', 2.8) : shape('M52 88C42 80 36 68 34 54C44 60 54 66 60 76Z', '#e9e4ff', 2.8);
      return shape('M56 71C76 59 124 59 144 71L143 80C124 69 76 69 57 80Z', st >= 5 ? c.trim : plates(st), 2.8) + shape('M100 50L110 65L100 81L90 65Z', 'G', 2.6) + path('M100 54L100 77L93 65Z', 'rgba(255,255,255,.55)') + cup(wing);
    },
  },
  mochi: {
    behind: (c, st) => (st >= 6 ? wings() : '') + tail(st) + (st >= 2 ? cel('M116 124C140 122 158 132 178 124C172 138 154 146 142 142C150 150 160 154 170 152C152 164 126 156 112 138', c.trim, path('M170 136L110 130L140 170Z', SHADE), 2.8) : ''),
    body: (c, st) => legs(c) + boots(c, st, c.cloth2) + torso(c, st >= 2 ? c.cloth : '#ff9d7a', path('M80 118L104 150L120 118L126 124L104 164L76 124Z', st >= 2 ? c.cloth2 : '#fff', 'opacity=".85"') + path('M78 148H124V156H78Z', c.trim)) + (st >= 3 ? shape('M96 146H106V158H96Z', 'G', 2.4) : '') + (st >= 4 ? line('M84 128L118 150', 4, '#5b3a2a') : ''),
    arms: (c, st) => {
      const cl = st >= 2 ? c.cloth : '#ff9d7a', glove = st >= 3 ? c.cloth2 : c.skin;
      const boom = (x, y, s, r) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${shape('M6 -26A26 26 0 1 0 26 6A21 21 0 0 1 6 -26Z', 'G', 2.8)}${path('M-14 -12A20 20 0 0 0 0 20A24 24 0 0 1 -14 -12Z', 'rgba(255,255,255,.75)')}</g>`;
      return (st >= 3 ? boom(44, 150, st >= 4 ? .95 : .78, 200) : '') + (st >= 4 ? boom(156, 150, .95, 20) : '') + sleeve(c, 58, 150, cl, glove) + flip(sleeve(c, 58, 152, cl, glove))
        + (st === 2 ? `<g transform="rotate(12 148 146)">${both('')}${shape('M136 134H148V152H134ZM150 134H162L164 152H150Z', '#46566e', 2.6)}${oval(141, 153, 7, 4, 'G', `stroke="${INK}" stroke-width="2.4"`)}${oval(157, 153, 7, 4, 'G', `stroke="${INK}" stroke-width="2.4"`)}</g>` : '')
        + (st >= 2 ? cel('M78 120C90 131 110 131 122 120C128 130 120 139 100 139C80 139 72 130 78 120', c.trim, path('M74 131H128V142H74Z', SHADE), 2.8) : '');
    },
    top: (c, st) => st >= 3 ? shape('M57 66C76 55 124 55 143 66L142 76C124 65 76 65 58 76Z', st >= 5 ? '#fff' : c.cloth2, 2.8) + shape('M84 56H116L112 73H88Z', st >= 5 ? c.trim : '#dfe7f5', 2.6) + moon(100, 64, 5.5, 'G') + (st >= 4 ? foxMask(st) : '') : '',
  },
  boba: {
    behind: (c, st) => (st >= 6 ? wings() : '') + (st >= 3 ? cape(c.cloth2, '#180a3c', st >= 4 ? 8 : 0) : ''),
    body: (c, st) => legs(c) + boots(c, st, c.cloth2) + (st >= 2 ? cel('M82 122C90 128 110 128 118 122C124 138 132 156 134 172C122 180 78 180 66 172C68 156 76 138 82 122', c.cloth, path('M108 120L130 120L140 184L102 184Z', SHADE) + path('M64 164Q100 178 136 164L136 184L64 184Z', c.trim) + path('M95 126H105L107 180H93Z', c.soft)) : torso(c, '#ff9fc4', path('M97 124H103V164H97Z', LIGHT))) + (st >= 3 ? shape('M100 130L107 138L100 147L93 138Z', 'G', 2.4) : moon(100, 141, 6.5, '#ffcf6b')),
    arms: (c, st) => {
      const cl = st >= 2 ? c.cloth : '#ff9fc4';
      const orb = st >= 3 ? oval(54, 128, st >= 4 ? 17 : 13, st >= 4 ? 17 : 13, 'G', 'opacity=".35"') + oval(54, 128, st >= 4 ? 11 : 8, st >= 4 ? 11 : 8, 'G') + star(54, 128, st >= 4 ? 16 : 12) : '';
      const staff = st === 2 ? `<g transform="rotate(16 146 140)">${shape('M143 108H149V160H143Z', '#9a6238', 2.6)}${star(146, 102, 13, 'G')}</g>`
        : st >= 3 ? `<g transform="rotate(8 150 140)">${shape('M147 96H154V188H147Z', '#a8703f', 2.8)}<g transform="translate(150 78) scale(${st >= 4 ? 1.1 : .9})">${shape('M7 -24A25 25 0 1 0 24 8A19 19 0 0 1 7 -24Z', c.trim, 2.8)}${oval(3, -1, 8, 8, 'G', `stroke="${INK}" stroke-width="2.6"`)}${oval(0, -4, 2.6, 2.6, '#fff')}</g></g>` : '';
      return staff + orb + sleeve(c, 58, 148, cl, c.skin) + flip(sleeve(c, 54, 146, cl, c.skin)) + (st >= 2 ? cel('M80 120C90 130 110 130 120 120C126 128 120 136 100 137C80 136 74 128 80 120', c.soft, path('M74 129H126V140H74Z', SHADE), 2.8) : '');
    },
    top: (c, st) => st === 3 || st === 4 ? cel('M62 60C70 34 86 12 124 -2C128 6 124 12 118 12C130 24 136 42 138 60', c.cloth, path('M100 0L140 0L142 64L112 64Z', SHADE) + star(92, 38, 8, c.trim) + star(114, 26, 5, '#fff')) + cel('M38 64C60 48 140 48 162 64C168 72 140 74 100 74C60 74 32 72 38 64', c.cloth2, path('M60 60Q100 52 140 60L138 68Q100 60 62 68Z', c.trim)) + star(124, 2, st >= 4 ? 13 : 9, 'G')
      : st >= 5 ? shape('M58 72C76 62 124 62 142 72L141 78C124 69 76 69 59 78Z', c.trim, 2.8) + shape('M100 50L110 64L100 80L90 64Z', 'G', 2.6) + both(shape('M62 72C56 62 56 50 62 42C68 50 72 58 74 66Z', c.trim, 2.6)) : '',
  },
};
function tail(st) {
  const one = r => `<g transform="rotate(${r} 104 152)">${cel('M104 156C74 170 38 168 22 142C14 126 20 108 32 98C32 110 38 118 48 122C70 130 92 136 104 146', 'H', path('M22 142C14 126 20 108 32 98C32 110 38 118 48 122L36 134L40 150Z', '#fffaf2') + path('M30 160Q70 168 110 150L110 180L30 180Z', SHADE))}</g>`;
  return st >= 6 ? one(34) + one(12) + one(-12) : st >= 4 ? one(26) + one(-4) : one(6);
}
function foxMask(st) { return `<g transform="translate(136 40) rotate(24) scale(.82)">${shape('M-20 -10L-18 -26L-6 -17H6L18 -26L20 -10C18 8 8 18 0 22C-8 18 -18 8 -20 -10Z', '#fff', 3.2)}${line('M-12 -3Q-8 -7 -3 -2M12 -3Q8 -7 3 -2', 3)}${path('M-18 -24L-14 -14L-8 -17ZM18 -24L14 -14L8 -17Z', '#ff5a5a')}${oval(0, 10, 3, 2.4, INK)}</g>`; }

// ---- faces ----
// Eyes are the heart of the anime look: a heavy lash, a deep iris that lightens downwards, and two highlights.
function eye(mood) {
  const x = 78, y = 94, brow = {calm: 'M66 77Q76 71 88 75', happy: 'M66 73Q76 67 87 72', wary: 'M65 74Q76 74 90 82', bored: 'M66 78Q77 76 88 77', sleepy: 'M66 79Q76 76 87 80', alarm: 'M64 71Q76 74 91 83', blink: 'M66 78Q76 73 88 76'}[mood];
  const b = line(brow, 3.4, '#5a2f35');
  if (mood === 'happy') return b + line('M66 97Q78 80 90 97', 4.6) + line('M66 97L62 94', 3.4);
  if (mood === 'sleepy' || mood === 'blink') return b + line('M66 93Q78 102 90 93', 4.4) + line('M67 94L62 97M71 98L68 102', 2.8);
  const half = mood === 'bored', fierce = mood === 'wary' || mood === 'alarm';
  const id = 'e' + clips++, lid = half ? 'M64 92L92 92L92 116L64 116Z' : fierce ? 'M62 80L92 88L94 116L60 116Z' : 'M60 76H96V116H60Z';
  const white = 'M66 91C67 80 88 79 91 90C92 102 87 110 79 110C71 110 66 102 66 91Z';
  return b + `<clipPath id="${id}"><path d="${lid}"/></clipPath><g clip-path="url(#${id})"><clipPath id="${id}w"><path d="${white}"/></clipPath>${path(white, '#fff')}<g clip-path="url(#${id}w)">
    ${oval(79.5, 96, mood === 'alarm' ? 8 : 10.5, mood === 'alarm' ? 10 : 14, 'G')}${path('M66 78H93V94Q80 88 66 94Z', 'rgba(20,5,50,.62)')}${oval(79.5, 96, 4.4, 6.4, '#1a0b2a')}${oval(79.5, 105.5, 6.5, 3.6, 'rgba(255,255,255,.55)')}${path('M64 78H94V86Q79 82 64 88Z', 'rgba(60,30,90,.35)')}
    ${oval(75, 90, 4, 4.8, '#fff')}${oval(84.5, 101, 2, 2.4, '#fff')}</g></g>`
    + (half ? line('M63 92L93 91', 4.8) : fierce ? line('M62 82Q78 82 93 90', 5) + line('M62 82L58 79', 3.4) : line('M63 92C66 78 88 76 93 88', 5) + line('M64 89L58 86M66 84L61 79', 3)) + line('M73 111Q79 112.500 85 110.500', 1.8, 'rgba(43,23,48,.7)');
}
const MOUTH = {
  calm: () => line('M94 111Q100 116 107 110', 3) + path('M103 112.500L107 110.500L105.800 116Z', '#fff'),
  happy: () => cel('M89 107C94 109.500 106 109.500 111 107C111 118 106 123 100 123C94 123 89 118 89 107', '#8c2440', oval(100, 122, 7, 5, '#ff7f8f') + path('M90 107H110V110.500H90Z', '#fff'), 2.6),
  wary: () => cel('M91 110C96 108 104 108 109 110C109 115 104 117 100 117C96 117 91 115 91 110', '#fff', line('M97 109V117M103 109V117', 1.4), 2.4),
  bored: () => line('M94 113Q100 111 106 112', 3),
  sleepy: () => oval(100, 113, 4, 4.6, '#8c2440', `stroke="${INK}" stroke-width="2.4"`),
  alarm: () => cel('M92 109C96 106 104 106 108 109C110 118 106 123 100 123C94 123 90 118 92 109', '#8c2440', oval(100, 122, 6, 4.5, '#ff7f8f') + path('M92 106H108V110.500H92Z', '#fff'), 2.6),
  blink: () => line('M94 111Q100 116 107 110', 3),
};
const MOODS = ['calm', 'happy', 'wary', 'sleepy', 'bored', 'alarm', 'blink'];
function face(mood) { clips = 0; return both(eye(mood)) + MOUTH[mood](); }
const cheeks = (who, c) => both(oval(66, 109, 7, 4, c.blush, 'opacity=".6"') + line('M63 110L65 107M67 110.500L69 107.500', 1.4, c.blush)) + (who === 'mochi' ? both(line('M57 104L48 102M58 109L49 111', 1.8, 'rgba(43,23,48,.55)')) : '') + line('M99 104L101 104', 2, 'rgba(120,50,50,.6)');
// All three fused: a moon god with the knight's sword and armour, Mochi's ears and tails, and Boba's robe and magic.
function god() {
  clips = 100;
  const c = WHO.knight, plate = '#fffdf4', gold = '#ffd15a', night = '#2a1f6b';
  const rays = [...Array(12)].map((_, i) => `<path transform="rotate(${i * 30} 100 82)" d="M93 6L100 ${i % 2 ? 0 : -6}L107 6Z" fill="${['#6f9cff', '#ffb46b', '#b07bff'][i % 3]}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`).join('');
  const ring = `<circle cx="100" cy="82" r="74" fill="none" stroke="${INK}" stroke-width="11"/><circle cx="100" cy="82" r="74" fill="none" stroke="${gold}" stroke-width="6"/>` + rays;
  const tails = [40, 18, -6].map((r, i) => tail(1).replace(/rotate\(6 /, `rotate(${r} `).replace(/"H"/g, `"${['#6f9cff', '#ffb46b', '#b07bff'][i]}"`)).join('');
  const feathers = both([0, 1, 2].map(i => shape(`M88 ${128 + i * 7}C${58 - i * 2} ${112 + i * 15} ${26 + i * 4} ${96 + i * 21} ${-2 + i * 12} ${70 + i * 32}C${2 + i * 9} ${106 + i * 23} ${40 + i * 4} ${134 + i * 13} 86 ${146 + i * 6}Z`, ['#ffffff', '#ffe9b0', '#ffffff'][i], 2.4)).reverse().join(''));
  const robe = cel('M82 122C90 128 110 128 118 122C124 138 130 156 132 170C122 178 78 178 68 170C70 156 76 138 82 122', night, path('M108 120L130 120L140 184L102 184Z', SHADE) + path('M64 162Q100 176 136 162L136 184L64 184Z', gold) + path('M78 118H122V134C112 148 88 148 78 134Z', plate));
  const sword = `<g transform="rotate(-24 56 150)">${shape('M48 76L57 48L66 76V138H48Z', 'G', 2.8)}${path('M56 58L61 78V136H56Z', '#fff')}${shape('M36 128A21 21 0 0 0 78 128A24 14 0 0 1 36 128Z', gold, 2.8)}${shape('M53 144H61V160H53Z', '#5b2f3f', 2.6)}</g>`;
  const orb = oval(150, 126, 19, 19, 'G', 'opacity=".35"') + oval(150, 126, 13, 13, 'G', `stroke="${INK}" stroke-width="2.6"`) + moon(150, 126, 8.5, '#fff') + star(166, 108, 7) + star(134, 110, 5);
  const crown = shape('M57 72C76 60 124 60 143 72L141 80C124 70 76 70 59 80Z', gold, 2.8) + both(shape('M66 68L62 48L78 63Z', gold, 2.6)) + `<g transform="translate(100 54)">${shape('M5 -18A18 18 0 1 0 17 7A14 14 0 0 1 5 -18Z', plate, 2.8)}</g>` + oval(103, 56, 5, 5, 'G', `stroke="${INK}" stroke-width="2.4"`);
  return ring + feathers + tails + cape('#5a2fc0', '#1a0a45', 8) + foxEars() + SUPER.back() + legs(c) + boots(c, 5, plate) + robe + shape('M100 129L108 138L100 149L92 138Z', 'G', 2.4)
    + sword + sleeve(c, 58, 152, night, plate) + orb + flip(sleeve(c, 54, 150, night, plate)) + both(cel('M86 124C74 112 58 118 58 136C68 140 80 138 86 134', plate, path('M58 132Q74 128 88 134L86 142L58 142Z', 'rgba(200,140,40,.4)'), 2.8)) + ear(c) + head(c) + cheeks('knight', c) + SUPER.front() + crown;
}
function character(who, st) {
  if (who === 'eclipse') return god();
  clips = 100;
  const c = WHO[who], hair = st >= 5 ? SUPER : HAIR[who], gear = GEAR[who];
  const parts = st === 0 ? hair.back(st) + (who === 'mochi' ? '' : ear(c)) + BABY[who](c) + head(c) + cheeks(who, c) + hair.front(st)
    : gear.behind(c, st) + (st >= 5 && who === 'mochi' ? foxEars() : '') + (st >= 5 && who === 'boba' ? bobaTails() : '') + hair.back(st) + gear.body(c, st) + gear.arms(c, st) + (who === 'mochi' ? '' : ear(c)) + head(c) + cheeks(who, c) + hair.front(st) + gear.top(c, st);
  return parts;
}
function foxEars() { return both(cel('M60 60C42 42 34 16 38 -4C60 4 78 18 86 40', 'H', path('M66 50C54 38 48 22 48 10C62 18 72 28 76 42Z', '#ffb9b0'))); }
function bobaTails() { return both(cel('M56 76C36 92 26 124 34 158C40 152 44 146 46 140C50 150 56 156 64 158C58 134 62 112 68 98', 'G', path('M54 80L70 100L64 160L50 160Z', SHADE))); }
const page = (inner, H, G, size = 200) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -12 208 208" width="${size}" height="${size}">${inner.replace(/"H"/g, `"${H}"`).replace(/"G"/g, `"${G}"`)}</svg>`;
module.exports = {WHO, MOODS, face, character, page};
