import type { ReactNode } from 'react'
// Íconos planos en SVG que reemplazan los emojis de las escenas (28 nov 2026).
// Cada dibujo ocupa una caja de −50 a 50; <Icono> lo pone donde iba el emoji (x, y como línea base del texto, s = tamaño).

const T = '#3a3a3a'
const piel = '#d9a77a'

const ARB = <g><rect x="-7" y="5" width="14" height="40" fill="#7a5a3a" /><circle cy="-18" r="30" fill="#4f8f4f" /><circle cx="-22" cy="0" r="18" fill="#4f8f4f" /><circle cx="22" cy="0" r="18" fill="#4f8f4f" /></g>
const AVE = (c: string, ala: string) => <g><ellipse cx="-4" cy="6" rx="30" ry="22" fill={c} /><circle cx="22" cy="-16" r="15" fill={c} /><path d="M34 -18 l14 4 -14 6z" fill="#e8a530" /><circle cx="25" cy="-19" r="3.5" fill={T} /><path d="M-8 0 q-18 -30 -38 -10 q20 4 30 20z" fill={ala} /><path d="M-30 14 l-18 10 4 -16z" fill={ala} /></g>

const DIB: Record<string, ReactNode> = {
  '🌽': <g><path d="M-12 40 q-20 -50 0 -88 q12 -6 18 2 q14 40 -4 86z" fill="#6a9a3a" /><ellipse cx="4" cy="-6" rx="16" ry="40" fill="#f2c94c" />{Array.from({ length: 12 }, (_, k) => <circle key={k} cx={-4 + (k % 2) * 10} cy={-36 + Math.floor(k / 2) * 12} r="4.5" fill="#e8b030" />)}<path d="M16 40 q20 -40 4 -80 q-4 30 -12 80z" fill="#7aaa4a" /></g>,
  '🌳': ARB,
  '🦜': <g><path d="M-6 -30 q30 -10 30 20 q0 36 -20 50 q-24 -10 -24 -40 q0 -20 14 -30z" fill="#2e9a4a" /><circle cx="4" cy="-28" r="14" fill="#d83a2a" /><path d="M14 -30 q14 4 6 16 q-4 -6 -10 -6z" fill="#f2e0b0" /><circle cx="6" cy="-30" r="3" fill={T} /><path d="M-6 0 q-14 20 -8 46 l10 -6 q-4 -20 6 -30z" fill="#3a6ad8" /><path d="M8 34 l-6 16 h12z" fill="#e8c23a" /></g>,
  '🐦': AVE('#4aa0e0', '#2f7fc1'),
  '🐟': <g><path d="M-36 0 q30 -30 60 0 q-30 30 -60 0z" fill="#5f9fd6" /><path d="M-36 0 l-14 -14 v28z" fill="#3f7fb8" /><circle cx="12" cy="-4" r="4" fill={T} /></g>,
  '🐝': <g><ellipse rx="26" ry="18" fill="#f2c94c" /><path d="M-8 -17 v34 M6 -17 v34" stroke={T} strokeWidth="7" /><circle cx="26" cy="-2" r="10" fill={T} /><ellipse cx="-4" cy="-24" rx="14" ry="10" fill="#dff0fa" stroke="#9ab" /><ellipse cx="10" cy="-22" rx="12" ry="9" fill="#dff0fa" stroke="#9ab" /><path d="M-26 0 l-10 0" stroke={T} strokeWidth="4" /></g>,
  '🌸': <g>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx="0" cy="-22" rx="14" ry="22" fill="#f4a8c8" transform={`rotate(${a})`} />)}<circle r="10" fill="#e8c23a" /></g>,
  '🫘': <g>{[[-14, -6], [12, -10], [0, 14]].map(([x, y], k) => <ellipse key={k} cx={x} cy={y} rx="16" ry="11" fill="#8a2a2a" transform={`rotate(${k * 40} ${x} ${y})`} />)}</g>,
  '🦫': <g><ellipse cx="0" cy="10" rx="38" ry="26" fill="#9a6a3a" /><ellipse cx="30" cy="-6" rx="18" ry="16" fill="#9a6a3a" /><rect x="40" y="-10" width="10" height="12" rx="4" fill="#6a4a2a" /><circle cx="32" cy="-12" r="3.5" fill={T} /><circle cx="22" cy="-22" r="5" fill="#7a4a2a" />{[-24, -8, 10, 24].map((x) => <rect key={x} x={x - 4} y="30" width="8" height="12" fill="#7a4a2a" />)}</g>,
  '🦌': <g><ellipse cx="-4" cy="6" rx="30" ry="18" fill="#b0783a" /><path d="M20 -4 l10 -28 h10 l-4 30z" fill="#b0783a" /><path d="M32 -30 l-8 -14 M32 -30 l4 -16 M36 -30 l12 -10" stroke="#6a4a2a" strokeWidth="3" /><circle cx="36" cy="-24" r="3" fill={T} />{[-24, -12, 8, 18].map((x) => <rect key={x} x={x - 3} y="20" width="6" height="26" fill="#8a5a2a" />)}<circle cx="-10" cy="0" r="3" fill="#f2e0c0" /><circle cx="2" cy="4" r="3" fill="#f2e0c0" /></g>,
  '🦉': <g><ellipse cy="8" rx="30" ry="38" fill="#9a7a5a" /><ellipse cy="18" rx="18" ry="22" fill="#d8c0a0" /><circle cx="-12" cy="-14" r="11" fill="#fff" /><circle cx="12" cy="-14" r="11" fill="#fff" /><circle cx="-12" cy="-14" r="5" fill={T} /><circle cx="12" cy="-14" r="5" fill={T} /><path d="M-4 -4 l4 8 4 -8z" fill="#e8a530" /><path d="M-26 -34 l8 12 M26 -34 l-8 12" stroke="#7a5a3a" strokeWidth="5" /></g>,
  '👵': <g><circle cy="-12" r="26" fill={piel} /><path d="M-28 -18 q0 -30 28 -30 q28 0 28 30 q-10 -16 -28 -16 q-18 0 -28 16z" fill="#ddd" /><circle cy="-46" r="10" fill="#ddd" /><circle cx="-9" cy="-12" r="3" fill={T} /><circle cx="9" cy="-12" r="3" fill={T} /><path d="M-8 0 q8 6 16 0" stroke={T} strokeWidth="2" fill="none" /><path d="M-30 46 q0 -32 30 -32 q30 0 30 32z" fill="#8a5aa8" /></g>,
  '🐸': <g><ellipse cy="12" rx="38" ry="26" fill="#6ab04a" /><circle cx="-18" cy="-14" r="13" fill="#6ab04a" /><circle cx="18" cy="-14" r="13" fill="#6ab04a" /><circle cx="-18" cy="-16" r="6" fill={T} /><circle cx="18" cy="-16" r="6" fill={T} /><path d="M-16 12 q16 12 32 0" stroke="#2a5a2a" strokeWidth="3" fill="none" /></g>,
  '🐜': <g fill={T}><circle cx="-24" r="11" /><ellipse cx="0" rx="10" ry="8" /><ellipse cx="26" rx="16" ry="12" />{[-8, 0, 8].map((x) => <path key={x} d={`M${x} 0 l-10 22 M${x} 0 l-10 -22`} stroke={T} strokeWidth="3" />)}<path d="M-30 -8 l-10 -16 M-28 -10 l2 -18" stroke={T} strokeWidth="2.5" /></g>,
  '🐆': <g><ellipse cx="-4" cy="6" rx="36" ry="18" fill="#e8b040" /><circle cx="34" cy="-6" r="14" fill="#e8b040" /><circle cx="30" cy="-18" r="4" fill="#e8b040" /><circle cx="38" cy="-8" r="2.5" fill={T} />{[[-24, 0], [-10, 8], [4, -2], [14, 10], [-16, 14], [-2, 14]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="3.5" fill="none" stroke="#5a3a1a" strokeWidth="2" />)}<path d="M-40 4 q-14 -6 -10 -24" stroke="#e8b040" strokeWidth="6" fill="none" />{[-26, -14, 12, 22].map((x) => <rect key={x} x={x - 3} y="20" width="7" height="22" fill="#d8a030" />)}</g>,
  '🌺': <g>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx="0" cy="-22" rx="16" ry="24" fill="#e04a5a" transform={`rotate(${a})`} />)}<circle r="9" fill="#f6d55c" /><path d="M0 0 l20 -26" stroke="#f6d55c" strokeWidth="3" /></g>,
  '🌱': <g><path d="M0 40 v-40" stroke="#4f8a3c" strokeWidth="5" /><path d="M0 0 q-30 -10 -30 -34 q24 0 30 30z" fill="#6ab04a" /><path d="M0 -6 q26 -8 28 -32 q-22 2 -28 28z" fill="#8ac06a" /><rect x="-26" y="36" width="52" height="10" rx="3" fill="#7a5a3a" /></g>,
  '🌊': <g><path d="M-46 20 q16 -40 46 -36 q-24 10 -10 26 q14 14 36 -4 q-4 30 -40 34 q-24 2 -32 -20z" fill="#3f7fc1" /><path d="M-46 36 h92" stroke="#5f9fd6" strokeWidth="8" /></g>,
  '🪲': <g><ellipse cy="6" rx="24" ry="30" fill="#3a8a4a" /><circle cy="-30" r="12" fill="#2a6a3a" /><line x1="0" y1="-20" x2="0" y2="36" stroke="#1a4a2a" strokeWidth="2" />{[-10, 4, 18].map((y) => <path key={y} d={`M-24 ${y} l-16 6 M24 ${y} l16 6`} stroke={T} strokeWidth="3" />)}</g>,
  '🪓': <g><rect x="-4" y="-40" width="8" height="84" rx="3" fill="#a8743a" transform="rotate(30)" /><path d="M-6 -46 q-30 -6 -34 22 l30 -4z" fill="#9aa0a6" stroke={T} strokeWidth="2" transform="rotate(30)" /></g>,
  '🦎': <g><path d="M-44 10 q20 -8 40 -2 q20 -10 40 -6 q8 4 0 8 q-20 2 -40 8 q-20 4 -40 -8z" fill="#6ab04a" /><circle cx="36" cy="-1" r="2.5" fill={T} />{[-14, 14].map((x) => <path key={x} d={`M${x} 6 l-6 14 M${x} 2 l-6 -14`} stroke="#4a8a2a" strokeWidth="4" />)}</g>,
  '🦋': <g><path d="M0 0 q-40 -50 -44 -10 q0 24 44 10z" fill="#e8902a" /><path d="M0 0 q40 -50 44 -10 q0 24 -44 10z" fill="#e8902a" /><path d="M0 4 q-30 40 -36 14 q4 -14 36 -14z" fill="#c8601a" /><path d="M0 4 q30 40 36 14 q-4 -14 -36 -14z" fill="#c8601a" /><ellipse rx="4" ry="22" fill={T} /></g>,
  '🦅': <g><path d="M-48 -4 q24 -20 44 4 q20 -24 44 -4 q-20 6 -30 16 h-28 q-10 -10 -30 -16z" fill="#6a4a2a" /><circle cy="-12" r="11" fill="#f2f0e8" /><path d="M8 -12 l10 4 -10 4z" fill="#e8a530" /><path d="M-8 12 h16 l-8 24z" fill="#6a4a2a" /></g>,
  '🥔': <g><ellipse rx="38" ry="28" fill="#c8a06a" transform="rotate(-15)" />{[[-14, -6], [8, 8], [16, -10]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="3" fill="#8a6a3a" />)}</g>,
  '🚫': <g><circle r="36" fill="#fff" stroke="#d23a2a" strokeWidth="9" /><path d="M-24 -24 L24 24" stroke="#d23a2a" strokeWidth="9" /></g>,
  '🙏': <g><path d="M-4 40 v-40 q0 -30 -10 -40 q-14 10 -14 40 l10 40z" fill={piel} stroke="#a8784a" strokeWidth="2" /><path d="M4 40 v-40 q0 -30 10 -40 q14 10 14 40 l-10 40z" fill={piel} stroke="#a8784a" strokeWidth="2" /></g>,
  '🔬': <g><rect x="-30" y="34" width="60" height="10" rx="3" fill="#555" /><path d="M-14 34 q-12 -30 10 -50" stroke="#555" strokeWidth="8" fill="none" /><rect x="-2" y="-46" width="16" height="44" rx="4" fill="#3f6fb8" transform="rotate(-25 6 -24)" /><rect x="-10" y="8" width="36" height="6" fill="#888" /></g>,
  '🔍': <g><circle cx="-8" cy="-8" r="24" fill="#dff0fa" stroke="#555" strokeWidth="8" /><path d="M10 10 l26 26" stroke="#8a5a2a" strokeWidth="12" strokeLinecap="round" /></g>,
  '🔁': <g fill="none" stroke="#3f6fb8" strokeWidth="9" strokeLinecap="round"><path d="M-30 -6 q0 -24 26 -24 h28" /><path d="M14 -42 l12 12 -12 12" /><path d="M30 6 q0 24 -26 24 h-28" /><path d="M-14 42 l-12 -12 12 -12" /></g>,
  '💧': <path d="M0 -44 C22 -10 28 8 0 40 C-28 8 -22 -10 0 -44Z" fill="#3f8fd8" />,
  '👩‍🌾': <g><circle cy="-10" r="22" fill={piel} /><path d="M-40 -22 q40 -30 80 0 z" fill="#e8c86a" /><rect x="-22" y="-30" width="44" height="10" fill="#c8a040" /><circle cx="-8" cy="-10" r="3" fill={T} /><circle cx="8" cy="-10" r="3" fill={T} /><path d="M-30 46 q0 -36 30 -36 q30 0 30 36z" fill="#4f8a3c" /></g>,
  '👑': <path d="M-34 20 L-34 -16 L-16 4 L0 -24 L16 4 L34 -16 L34 20 Z" fill="#f2c94c" stroke="#a8842a" strokeWidth="3" />,
  '👂': <path d="M10 -40 q30 6 26 36 q-4 20 -20 30 q-8 6 -8 18 q-10 8 -20 -4 q14 -14 8 -24 q-24 -10 -16 -36 q10 -24 30 -20z" fill={piel} stroke="#a8784a" strokeWidth="3" />,
  '🐢': <g><ellipse cy="4" rx="36" ry="24" fill="#5a8a3a" /><path d="M-24 4 h48 M0 -18 v44 M-16 -12 l32 32 M16 -12 l-32 32" stroke="#3a6a2a" strokeWidth="2" /><circle cx="40" cy="0" r="10" fill="#8aba5a" /><circle cx="43" cy="-3" r="2" fill={T} />{[-22, 20].map((x) => <ellipse key={x} cx={x} cy="28" rx="8" ry="6" fill="#8aba5a" />)}</g>,
  '🐒': <g><ellipse cy="14" rx="22" ry="26" fill="#8a5a3a" /><circle cy="-22" r="18" fill="#8a5a3a" /><ellipse cy="-18" rx="11" ry="10" fill="#e0b890" /><circle cx="-5" cy="-22" r="2.5" fill={T} /><circle cx="5" cy="-22" r="2.5" fill={T} /><circle cx="-20" cy="-24" r="7" fill="#e0b890" /><circle cx="20" cy="-24" r="7" fill="#e0b890" /><path d="M20 30 q30 0 24 -30" stroke="#8a5a3a" strokeWidth="6" fill="none" /></g>,
  '🐄': <g><rect x="-36" y="-14" width="58" height="34" rx="10" fill="#fff" stroke={T} strokeWidth="2" /><ellipse cx="-14" cy="-2" rx="10" ry="7" fill={T} /><ellipse cx="10" cy="8" rx="8" ry="6" fill={T} /><rect x="20" y="-24" width="24" height="26" rx="8" fill="#fff" stroke={T} strokeWidth="2" /><ellipse cx="34" cy="0" rx="10" ry="6" fill="#f0a8b0" />{[-30, -18, 6, 16].map((x) => <rect key={x} x={x - 3} y="20" width="7" height="20" fill={T} />)}</g>,
  '🏡': <g><rect x="-30" y="-6" width="60" height="42" fill="#e8d3a8" stroke={T} strokeWidth="2" /><path d="M-40 -4 L0 -38 L40 -4Z" fill="#b5462c" stroke={T} strokeWidth="2" /><rect x="-8" y="12" width="16" height="24" fill="#7a5a3a" /><circle cx="36" cy="30" r="10" fill="#4f8f4f" /></g>,
  '🏞️': <g><rect x="-44" y="-34" width="88" height="70" rx="6" fill="#9ccbe8" /><path d="M-44 10 L-14 -22 L10 4 L26 -12 L44 6 V36 H-44Z" fill="#5a8a4a" /><path d="M-10 36 q10 -20 30 -26 q-6 14 -10 26z" fill="#3f8fd8" /></g>,
  '🏔️': <g><path d="M-46 36 L-6 -36 L14 -6 L24 -20 L46 36Z" fill="#8a8f96" /><path d="M-6 -36 L-16 -18 L-6 -22 L4 -14Z" fill="#fff" /></g>,
  '🎃': <g><ellipse rx="40" ry="30" fill="#e8902a" /><path d="M-14 -28 q-6 28 0 56 M14 -28 q6 28 0 56" stroke="#c8701a" strokeWidth="3" fill="none" /><rect x="-4" y="-40" width="8" height="12" fill="#4f8a3c" /></g>,
  '🍠': <g><ellipse rx="40" ry="20" fill="#b05a6a" transform="rotate(-20)" /><ellipse cx="18" cy="-6" rx="14" ry="10" fill="#f2c080" transform="rotate(-20)" /></g>,
  '🍍': <g><ellipse cy="12" rx="24" ry="32" fill="#e8b030" /><path d="M-18 -6 l36 36 M18 -6 l-36 36 M-20 18 l20 20 M20 18 l-20 20" stroke="#b07a1a" strokeWidth="2" /><path d="M0 -20 l-14 -26 l10 6 l4 -16 l4 16 l10 -6z" fill="#4f8a3c" /></g>,
  '🍌': <g><path d="M-36 -20 q10 50 70 30 q-10 -4 -14 -10 q-40 10 -48 -26z" fill="#f2d040" stroke="#a8902a" strokeWidth="2" /></g>,
  '🍄': <g><path d="M-40 0 q0 -38 40 -38 q40 0 40 38z" fill="#d83a2a" /><rect x="-10" y="0" width="20" height="36" rx="6" fill="#f2e8d8" />{[[-18, -18], [10, -24], [22, -8]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="6" fill="#fff" />)}</g>,
  '🌿': <g><path d="M0 44 q-6 -40 10 -84" stroke="#4f8a3c" strokeWidth="4" fill="none" />{[-30, -10, 10, 28].map((y, k) => <ellipse key={y} cx={k % 2 ? 14 : -12} cy={y} rx="14" ry="7" fill="#6ab04a" transform={`rotate(${k % 2 ? -30 : 30} ${k % 2 ? 14 : -12} ${y})`} />)}</g>,
  '🌶️': <g><path d="M-30 -26 q20 10 40 10 q24 0 20 30 q-10 20 -40 10 q-30 -16 -20 -50z" fill="#d83a2a" transform="rotate(30)" /><path d="M-34 -30 q-6 -10 6 -14" stroke="#4f8a3c" strokeWidth="5" fill="none" /></g>,
  '🌴': <g><path d="M0 44 q-4 -40 6 -64" stroke="#8a5a2a" strokeWidth="8" fill="none" />{[-60, -20, 20, 60, 100, 140].map((a) => <path key={a} d="M6 -20 q20 -20 40 -6 q-20 -4 -40 6z" fill="#4f8f4f" transform={`rotate(${a} 6 -20)`} />)}</g>,
  '🌡️': <g><rect x="-8" y="-44" width="16" height="64" rx="8" fill="#fff" stroke={T} strokeWidth="3" /><rect x="-3" y="-20" width="6" height="40" fill="#d83a2a" /><circle cy="28" r="14" fill="#d83a2a" stroke={T} strokeWidth="3" /></g>,
  '🌞': <g>{Array.from({ length: 8 }, (_, a) => <line key={a} x1="0" y1="-30" x2="0" y2="-44" stroke="#e8a530" strokeWidth="6" strokeLinecap="round" transform={`rotate(${a * 45})`} />)}<circle r="26" fill="#f6c445" /></g>,
  '🌙': <path d="M10 -40 a40 40 0 1 0 26 66 a32 32 0 1 1 -26 -66z" fill="#f6d55c" />,
  '➡️': <path d="M-40 -10 h44 v-18 l36 28 -36 28 v-18 h-44z" fill="#3f6fb8" />,
  '✍️': <g><rect x="-6" y="-44" width="12" height="70" rx="3" fill="#f2c94c" transform="rotate(35)" /><path d="M-30 36 h60" stroke={T} strokeWidth="4" /></g>,
  '⛰️': <g><path d="M-46 36 L-10 -30 L10 0 L22 -16 L46 36Z" fill="#7a8a6a" /></g>,
  '⚡': <path d="M6 -46 L-24 6 H-2 L-10 46 L24 -10 H2Z" fill="#f2c94c" stroke="#c8a030" strokeWidth="3" />,
  '☁️': <g fill="#b8c4cc"><circle r="22" /><circle cx="24" cy="6" r="18" /><circle cx="-24" cy="8" r="16" /><rect x="-40" y="6" width="80" height="18" rx="9" /></g>,
  '🌻': <g>{Array.from({ length: 10 }, (_, a) => <ellipse key={a} cy="-26" rx="8" ry="14" fill="#f2c94c" transform={`rotate(${a * 36})`} />)}<circle r="16" fill="#7a4a1a" /></g>,
}

/** Dibujo en el lugar de un emoji: (x, y) es la línea base del texto que reemplaza; s, el tamaño de letra. */
export function Icono({ e, x, y, s = 24, mueve = false }: { e: string; x: number | string; y: number | string; s?: number | string; mueve?: boolean }) {
  const t = Number(s)
  const cx = Number(x), cy = Number(y) - t * 0.35
  const k = (t * 1.3) / 100
  const d = DIB[e] ?? DIB[e.replace('️', '')] ?? <circle r="30" fill="#ccc" />
  return (
    <g transform={`translate(${cx} ${cy}) scale(${k})`}>
      {mueve ? <g>{d}<animateTransform attributeName="transform" type="translate" values="0 0;0 -6;0 0" dur="2.4s" repeatCount="indefinite" /></g> : d}
    </g>
  )
}
