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

const persona = (c: string) => <g><circle cy="-28" r="14" fill={piel} /><path d="M-18 -12 h36 v34 h-36z" fill={c} /><path d="M-14 22 v24 M14 22 v24" stroke={T} strokeWidth="8" /><path d="M-18 -8 l-10 26 M18 -8 l10 26" stroke={c} strokeWidth="8" strokeLinecap="round" /></g>
const cara = (boca: string, ojos: ReactNode, c = '#f6d55c') => <g><circle r="40" fill={c} stroke="#c8a030" strokeWidth="3" />{ojos}<path d={boca} stroke={T} strokeWidth="4" fill="none" strokeLinecap="round" /></g>
const ojosN = <g><circle cx="-14" cy="-8" r="5" fill={T} /><circle cx="14" cy="-8" r="5" fill={T} /></g>
const mamifero = (c: string, oreja = true) => <g><ellipse cy="8" rx="34" ry="20" fill={c} /><circle cx="30" cy="-10" r="15" fill={c} />{oreja && <circle cx="26" cy="-24" r="6" fill={c} />}<circle cx="35" cy="-12" r="2.5" fill={T} />{[-22, -10, 10, 22].map((x) => <rect key={x} x={x - 3} y="22" width="7" height="20" fill={c} />)}</g>
const frasco = (c: string, tapa = '#888') => <g><rect x="-20" y="-24" width="40" height="64" rx="8" fill={c} stroke={T} strokeWidth="2" /><rect x="-12" y="-38" width="24" height="16" rx="3" fill={tapa} /></g>

const DIB2: Record<string, ReactNode> = {
  '🔥': <g><path d="M0 -46 C-24 -14 -30 6 -22 24 C-14 44 14 44 22 24 C30 6 22 -6 12 -14 C12 0 6 6 0 10 C10 -8 8 -28 0 -46Z" fill="#e8602a" /><path d="M0 0 C-10 12 -12 22 -6 32 C0 40 10 36 10 26 C10 16 4 10 0 0Z" fill="#f6c445" /></g>,
  '🦠': <g><circle r="26" fill="#7ac06a" />{Array.from({ length: 10 }, (_, a) => <g key={a} transform={`rotate(${a * 36})`}><line x1="0" y1="-26" x2="0" y2="-40" stroke="#4a8a3a" strokeWidth="4" /><circle cy="-42" r="5" fill="#4a8a3a" /></g>)}<circle cx="-8" cy="-6" r="5" fill="#4a8a3a" /><circle cx="8" cy="8" r="4" fill="#4a8a3a" /></g>,
  '☀': DIB['🌞'], '☀️': DIB['🌞'],
  '🧍': persona('#3f6fb8'),
  '✂': <g stroke={T} strokeWidth="5" fill="none"><circle cx="-18" cy="26" r="12" /><circle cx="18" cy="26" r="12" /><path d="M-10 16 L22 -40 M10 16 L-22 -40" /></g>,
  '🍞': <g><path d="M-40 10 q0 -40 40 -40 q40 0 40 40 v26 h-80z" fill="#d8a05a" stroke="#a8743a" strokeWidth="3" /><path d="M-20 -14 l8 16 M2 -18 l8 16 M22 -12 l6 14" stroke="#a8743a" strokeWidth="3" /></g>,
  '🐻': mamifero('#8a5a3a'),
  '🐻‍❄️': mamifero('#f2f2ee'),
  '🪱': <path d="M-44 10 q14 -24 28 0 q14 24 28 0 q14 -24 28 0" stroke="#d88a8a" strokeWidth="12" fill="none" strokeLinecap="round" />,
  '🧠': <g><path d="M-36 10 q-10 -40 20 -44 q16 -10 32 0 q30 4 20 44 q-4 22 -36 22 q-32 0 -36 -22z" fill="#f0a8b8" stroke="#c06a80" strokeWidth="3" /><path d="M0 -34 v56 M-20 -14 q10 8 0 18 M20 -14 q-10 8 0 18" stroke="#c06a80" strokeWidth="3" fill="none" /></g>,
  '🚽': <g><rect x="-30" y="-44" width="30" height="34" rx="4" fill="#f0f0f0" stroke="#999" strokeWidth="3" /><path d="M-36 -6 h66 q0 30 -30 34 v16 h-16 v-16 q-20 -6 -20 -34z" fill="#fafafa" stroke="#999" strokeWidth="3" /></g>,
  '🧂': <g><path d="M-18 -20 h36 l6 60 h-48z" fill="#fff" stroke="#999" strokeWidth="3" /><path d="M-16 -20 q16 -26 32 0z" fill="#aaa" />{[-6, 0, 6].map((x) => <circle key={x} cx={x} cy="-26" r="2" fill="#555" />)}</g>,
  '🧀': <g><path d="M-44 20 L30 -30 L44 20Z" fill="#f2c94c" stroke="#c8a030" strokeWidth="3" />{[[0, 6, 6], [24, 0, 5], [-20, 14, 4]].map(([x, y, r], k) => <circle key={k} cx={x} cy={y} r={r} fill="#e0b030" />)}</g>,
  '⛽': <g><rect x="-28" y="-40" width="40" height="80" rx="6" fill="#d83a2a" /><rect x="-20" y="-30" width="24" height="18" fill="#fff" /><path d="M12 -20 h12 v40 q0 8 8 8" stroke={T} strokeWidth="5" fill="none" /></g>,
  '🧴': frasco('#9ac0e0', '#3f6fb8'),
  '🧬': <g fill="none" strokeWidth="5"><path d="M-14 -44 C30 -24 -30 24 14 44" stroke="#3f6fb8" /><path d="M14 -44 C-30 -24 30 24 -14 44" stroke="#e05a4a" />{[-30, -14, 14, 30].map((y) => <line key={y} x1="-10" y1={y} x2="10" y2={y} stroke="#999" strokeWidth="3" />)}</g>,
  '💪': <path d="M-40 30 q0 -30 20 -40 l6 -26 q14 -6 20 4 l-6 22 q30 -6 40 20 q6 30 -30 34 q-30 6 -50 -14z" fill={piel} stroke="#a8784a" strokeWidth="3" />,
  '🥤': <g><path d="M-24 -28 h48 l-8 70 h-32z" fill="#e05a4a" stroke={T} strokeWidth="2" /><rect x="-28" y="-36" width="56" height="10" rx="3" fill="#fff" stroke={T} strokeWidth="2" /><path d="M6 -36 l12 -14" stroke="#3f6fb8" strokeWidth="5" /></g>,
  '🧪': <g><path d="M-10 -44 h20 v66 q0 18 -10 18 q-10 0 -10 -18z" fill="#eef6fa" stroke={T} strokeWidth="3" /><path d="M-8 6 h16 v16 q0 14 -8 14 q-8 0 -8 -14z" fill="#8ac06a" /></g>,
  '🧊': <g><path d="M-30 -20 L0 -36 L30 -20 V22 L0 38 L-30 22Z" fill="#cfe8f6" stroke="#7aaac8" strokeWidth="3" /><path d="M-30 -20 L0 -4 L30 -20 M0 -4 V38" stroke="#7aaac8" strokeWidth="3" fill="none" /></g>,
  '🏭': <g><path d="M-44 40 V0 L-24 -12 V0 L-4 -12 V0 L16 -12 V40Z" fill="#a8a09a" stroke={T} strokeWidth="2" /><rect x="22" y="-40" width="14" height="80" fill="#8a827a" /><circle cx="30" cy="-46" r="8" fill="#bbb" /></g>,
  '🥪': <g><path d="M-40 20 L0 -30 L40 20Z" fill="#e8c88a" stroke="#a8843a" strokeWidth="3" /><path d="M-32 12 h64" stroke="#6ab04a" strokeWidth="6" /><path d="M-26 4 h52" stroke="#f2c94c" strokeWidth="5" /></g>,
  '🍯': <g><path d="M-28 -16 q-10 30 0 54 h56 q10 -24 0 -54z" fill="#e8a530" stroke="#a8742a" strokeWidth="3" /><rect x="-24" y="-30" width="48" height="14" rx="4" fill="#c8843a" /></g>,
  '🦊': <g><ellipse cy="10" rx="32" ry="18" fill="#e8782a" /><path d="M14 -6 l14 -26 l8 18 l10 -14 l-2 30 l-30 8z" fill="#e8782a" /><path d="M-30 14 q-18 -4 -14 -26 q10 10 20 14z" fill="#e8782a" /><path d="M-44 -12 l4 6" stroke="#fff" strokeWidth="5" />{[-20, -8, 10, 20].map((x) => <rect key={x} x={x - 3} y="24" width="6" height="18" fill={T} />)}<circle cx="34" cy="-4" r="2.5" fill={T} /></g>,
  '🐚': <g><path d="M-36 30 q-10 -50 30 -62 q40 -6 40 30 q0 26 -26 26 q-18 0 -18 -16 q0 -12 12 -12" fill="#f2d0b0" stroke="#c88a5a" strokeWidth="4" /></g>,
  '🦴': <g fill="#f2ece0" stroke="#bbb" strokeWidth="3"><rect x="-30" y="-8" width="60" height="16" rx="6" /><circle cx="-34" cy="-10" r="10" /><circle cx="-34" cy="10" r="10" /><circle cx="34" cy="-10" r="10" /><circle cx="34" cy="10" r="10" /></g>,
  '🐔': <g><ellipse cy="8" rx="28" ry="24" fill="#f2f0e8" stroke="#ccc" strokeWidth="2" /><circle cx="20" cy="-18" r="13" fill="#f2f0e8" stroke="#ccc" strokeWidth="2" /><path d="M14 -32 q4 -10 10 -2 q4 -8 8 2z" fill="#d83a2a" /><path d="M32 -18 l10 4 -10 4z" fill="#e8a530" /><circle cx="22" cy="-20" r="2.5" fill={T} /><path d="M-6 32 v12 M8 32 v12" stroke="#e8a530" strokeWidth="4" /></g>,
  '🐖': <g>{mamifero('#f0a8b0')}<ellipse cx="44" cy="-8" rx="7" ry="6" fill="#e08890" /></g>,
  '✋': <path d="M-24 40 q-16 -20 -14 -40 l-4 -26 q4 -6 10 0 l6 20 v-32 q6 -6 12 0 v28 v-36 q6 -6 12 0 v36 v-30 q6 -6 12 0 v34 l8 -12 q8 -2 8 6 l-14 30 q-8 22 -36 22z" fill={piel} stroke="#a8784a" strokeWidth="3" />,
  '🖐️': <path d="M-24 40 q-16 -20 -14 -40 l-4 -26 q4 -6 10 0 l6 20 v-32 q6 -6 12 0 v28 v-36 q6 -6 12 0 v36 v-30 q6 -6 12 0 v34 l8 -12 q8 -2 8 6 l-14 30 q-8 22 -36 22z" fill={piel} stroke="#a8784a" strokeWidth="3" />,
  '💊': <g transform="rotate(-35)"><rect x="-34" y="-14" width="68" height="28" rx="14" fill="#fff" stroke={T} strokeWidth="3" /><path d="M0 -14 h20 a14 14 0 0 1 0 28 h-20z" fill="#e05a4a" /></g>,
  '❄️': <g stroke="#5f9fd6" strokeWidth="5" strokeLinecap="round">{[0, 60, 120].map((a) => <g key={a} transform={`rotate(${a})`}><line y1="-40" y2="40" /><path d="M-10 -30 L0 -20 L10 -30 M-10 30 L0 20 L10 30" fill="none" /></g>)}</g>,
  '🐴': <g>{mamifero('#9a6a3a')}<path d="M18 -20 q4 -10 16 -6" stroke="#5a3a1a" strokeWidth="6" fill="none" /></g>,
  '♨️': <g><path d="M-40 20 q40 30 80 0" stroke="#d83a2a" strokeWidth="6" fill="none" />{[-16, 0, 16].map((x) => <path key={x} d={`M${x} 10 q-8 -12 0 -24 q8 -12 0 -24`} stroke="#d83a2a" strokeWidth="5" fill="none" />)}</g>,
  '🐍': <path d="M-40 30 q20 -30 40 0 q20 30 40 0 q10 -20 -10 -40 l10 -4" stroke="#5aa04a" strokeWidth="12" fill="none" strokeLinecap="round" />,
  '🎨': <g><path d="M0 -40 q44 0 44 34 q0 20 -20 18 q-14 -2 -14 12 q0 16 -14 16 q-40 0 -40 -40 q0 -40 44 -40z" fill="#f2e0c0" stroke="#a8843a" strokeWidth="3" />{[[-20, -14, '#d83a2a'], [0, -24, '#3f6fb8'], [22, -14, '#4f8a3c'], [-24, 10, '#f2c94c']].map(([x, y, c], k) => <circle key={k} cx={x as number} cy={y as number} r="7" fill={c as string} />)}</g>,
  '🥶': cara('M-12 18 h24', ojosN, '#9ac8ec'),
  '🍚': <g><path d="M-40 0 h80 q0 40 -40 40 q-40 0 -40 -40z" fill="#c8d8e8" stroke="#7a9ab8" strokeWidth="3" /><path d="M-34 0 q34 -34 68 0z" fill="#fbf8ee" /></g>,
  '❤️': <path d="M0 36 C-50 0 -36 -40 -10 -34 C0 -32 0 -24 0 -20 C0 -24 0 -32 10 -34 C36 -40 50 0 0 36Z" fill="#d83a4a" />,
  '❤': <path d="M0 36 C-50 0 -36 -40 -10 -34 C0 -32 0 -24 0 -20 C0 -24 0 -32 10 -34 C36 -40 50 0 0 36Z" fill="#d83a4a" />,
  '🫁': <g><path d="M-4 -40 v30 q-30 -10 -34 30 q-2 30 26 30 q12 0 12 -20z" fill="#e88a9a" stroke="#b05a6a" strokeWidth="3" /><path d="M4 -40 v30 q30 -10 34 30 q2 30 -26 30 q-12 0 -12 -20z" fill="#e88a9a" stroke="#b05a6a" strokeWidth="3" /></g>,
  '🛡️': <path d="M0 -42 L36 -28 Q36 20 0 44 Q-36 20 -36 -28Z" fill="#3f6fb8" stroke="#2a4a7a" strokeWidth="3" />,
  '🥛': <g><path d="M-22 -36 h44 l-6 76 h-32z" fill="#fff" stroke="#999" strokeWidth="3" /><path d="M-20 -20 h40 l-5 58 h-30z" fill="#f6f6f0" /></g>,
  '🩸': <path d="M0 -44 C22 -10 28 8 0 40 C-28 8 -22 -10 0 -44Z" fill="#c8283a" />,
  '💉': <g transform="rotate(-40)"><rect x="-10" y="-30" width="20" height="50" rx="3" fill="#eef6fa" stroke={T} strokeWidth="3" /><rect x="-7" y="-4" width="14" height="22" fill="#e05a4a" /><line y1="20" y2="44" stroke={T} strokeWidth="3" /><rect x="-14" y="-38" width="28" height="8" fill="#888" /></g>,
  '🌵': <g fill="#5a9a4a"><rect x="-8" y="-40" width="16" height="80" rx="8" /><path d="M-8 0 h-16 v-20 a6 6 0 0 1 12 0 v8 h4z M8 6 h16 v-24 a6 6 0 0 0 -12 0 v12 h-4z" /></g>,
  '✂️': <g stroke={T} strokeWidth="5" fill="none"><circle cx="-18" cy="26" r="12" /><circle cx="18" cy="26" r="12" /><path d="M-10 16 L22 -40 M10 16 L-22 -40" /></g>,
  '🦗': <g><ellipse rx="34" ry="12" fill="#6ab04a" /><circle cx="34" cy="-4" r="10" fill="#6ab04a" /><path d="M-10 0 l-24 -26 l-6 40 M10 8 l-6 22 M20 8 l8 22" stroke="#4a8a2a" strokeWidth="4" fill="none" /><path d="M40 -10 q10 -30 -20 -30" stroke="#4a8a2a" strokeWidth="2" fill="none" /></g>,
  '🍋': <g><ellipse rx="40" ry="28" fill="#f2d040" stroke="#c8a830" strokeWidth="3" /><path d="M-40 0 l-8 -4 v8z M40 0 l8 -4 v8z" fill="#c8a830" /></g>,
  '🪨': <path d="M-40 30 L-30 -14 L0 -34 L32 -20 L42 26Z" fill="#9a958e" stroke="#6a655e" strokeWidth="3" />,
  '🌧️': <g>{DIB['☁️']}{[-20, 0, 20].map((x) => <line key={x} x1={x} y1="30" x2={x - 6} y2="46" stroke="#3f7fc1" strokeWidth="4" />)}</g>,
  '👁️': <g><path d="M-44 0 q44 -40 88 0 q-44 40 -88 0z" fill="#fff" stroke={T} strokeWidth="3" /><circle r="16" fill="#6a8a4a" /><circle r="7" fill={T} /></g>,
  '🍬': <g><ellipse rx="22" ry="16" fill="#e05a8a" /><path d="M-22 0 l-18 -14 v28z M22 0 l18 -14 v28z" fill="#e05a8a" /></g>,
  '🏠': DIB['🏡'],
  '🚚': <g><rect x="-44" y="-26" width="56" height="42" fill="#3f6fb8" /><path d="M12 -14 h20 l12 16 v14 h-32z" fill="#5f8fd8" /><circle cx="-26" cy="20" r="9" fill={T} /><circle cx="28" cy="20" r="9" fill={T} /></g>,
  '🚛': <g><rect x="-44" y="-26" width="56" height="42" fill="#4f8a3c" /><path d="M12 -14 h20 l12 16 v14 h-32z" fill="#6ab04a" /><circle cx="-26" cy="20" r="9" fill={T} /><circle cx="28" cy="20" r="9" fill={T} /></g>,
  '🚌': <g><rect x="-44" y="-30" width="88" height="50" rx="8" fill="#f2c94c" stroke={T} strokeWidth="2" />{[-30, -10, 10].map((x) => <rect key={x} x={x} y="-22" width="16" height="14" fill="#9ac0e0" />)}<circle cx="-24" cy="22" r="9" fill={T} /><circle cx="24" cy="22" r="9" fill={T} /></g>,
  '♻️': <g fill="#4f8a3c">{[0, 120, 240].map((a) => <path key={a} d="M-6 -40 L10 -40 L24 -16 L32 -20 L26 0 L6 -4 L14 -8 L4 -26 L-12 -26Z" transform={`rotate(${a})`} />)}</g>,
  '🐈': <g>{mamifero('#e0a050')}<path d="M24 -24 l4 -12 l6 10z M34 -22 l6 -10 l2 12z" fill="#e0a050" /><path d="M-34 6 q-14 -20 -4 -34" stroke="#e0a050" strokeWidth="6" fill="none" /></g>,
  '🐕': <g>{mamifero('#b0804a')}<ellipse cx="22" cy="-10" rx="5" ry="10" fill="#7a5a2a" /><path d="M-34 4 l-10 -14" stroke="#b0804a" strokeWidth="6" /></g>,
  '🌼': <g>{Array.from({ length: 8 }, (_, a) => <ellipse key={a} cy="-24" rx="9" ry="16" fill="#fff" stroke="#ddd" transform={`rotate(${a * 45})`} />)}<circle r="12" fill="#f2c94c" /></g>,
  '🔒': <g><rect x="-28" y="-6" width="56" height="44" rx="6" fill="#e8b030" stroke="#a8843a" strokeWidth="3" /><path d="M-18 -6 v-14 a18 18 0 0 1 36 0 v14" stroke="#888" strokeWidth="7" fill="none" /><circle cy="14" r="6" fill={T} /></g>,
  '🦣': <g>{mamifero('#7a5a3a', false)}<path d="M34 -4 q6 30 -14 40" stroke="#7a5a3a" strokeWidth="9" fill="none" /><path d="M40 4 q16 20 -6 30" stroke="#f2ece0" strokeWidth="5" fill="none" /><path d="M-30 -6 q20 -20 50 -8" stroke="#5a3a1a" strokeWidth="4" fill="none" /></g>,
  '🐘': <g>{mamifero('#9aa0a8', false)}<path d="M38 -4 q8 30 -10 40" stroke="#9aa0a8" strokeWidth="9" fill="none" /><ellipse cx="22" cy="-8" rx="10" ry="14" fill="#8a9098" /></g>,
  '⛵': <g><path d="M-36 24 h72 l-12 16 h-48z" fill="#8a5a2a" /><path d="M0 20 V-44 L32 16Z" fill="#fff" stroke="#999" strokeWidth="2" /><path d="M-4 16 V-30 L-30 16Z" fill="#e8e0d0" stroke="#999" strokeWidth="2" /></g>,
  '🦥': <g><ellipse cy="10" rx="30" ry="22" fill="#a08060" /><circle cx="24" cy="-12" r="16" fill="#a08060" /><ellipse cx="26" cy="-12" rx="10" ry="8" fill="#e0c8a0" /><circle cx="22" cy="-14" r="2.5" fill={T} /><circle cx="30" cy="-14" r="2.5" fill={T} /><path d="M-40 -40 h80" stroke="#7a5a3a" strokeWidth="6" /><path d="M-20 -2 l-8 -36 M16 -4 l8 -34" stroke="#a08060" strokeWidth="7" /></g>,
  '🫏': <g>{mamifero('#8a8a8a')}<ellipse cx="26" cy="-30" rx="5" ry="14" fill="#8a8a8a" /></g>,
  '🧫': <g><ellipse rx="44" ry="18" fill="#eef6fa" stroke="#7aa0b8" strokeWidth="3" /><ellipse rx="36" ry="12" fill="#f6e8c0" />{[[-14, -2], [6, 4], [18, -4]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="4" fill="#e8a040" />)}</g>,
  '☄️': <g><path d="M-44 -40 L10 6 L-4 16Z" fill="#f6c445" opacity="0.7" /><circle cx="14" cy="14" r="20" fill="#8a7a6a" stroke="#e8602a" strokeWidth="4" /></g>,
  '🦐': <path d="M-30 -20 q50 -20 50 20 q0 30 -30 30 l-10 10 l-4 -16 q20 0 22 -16 q2 -20 -28 -18z" fill="#f08a6a" stroke="#c0603a" strokeWidth="3" />,
  '🪼': <g><path d="M-30 0 q0 -36 30 -36 q30 0 30 36z" fill="#c8a0e8" opacity="0.85" />{[-20, -6, 8, 22].map((x) => <path key={x} d={`M${x} 0 q6 14 0 26 q-6 12 0 20`} stroke="#a080c8" strokeWidth="3" fill="none" />)}</g>,
  '🥚': <ellipse cy="4" rx="28" ry="38" fill="#f6efe0" stroke="#c8b890" strokeWidth="3" />,
  '💀': <g><path d="M-30 -6 q0 -36 30 -36 q30 0 30 36 q0 16 -12 22 v14 h-36 v-14 q-12 -6 -12 -22z" fill="#f2f0e8" stroke="#999" strokeWidth="3" /><circle cx="-12" cy="-4" r="8" fill={T} /><circle cx="12" cy="-4" r="8" fill={T} /></g>,
  '🐊': <g><path d="M-46 10 q30 -20 70 -10 l20 4 q4 6 -4 8 l-30 4 q-30 10 -56 -6z" fill="#4a7a3a" />{[-30, -16, -2, 12].map((x) => <path key={x} d={`M${x} 0 l4 -8 l4 8`} fill="#3a6a2a" />)}<circle cx="24" cy="-2" r="2.5" fill={T} /></g>,
  '🦍': <g><ellipse cy="12" rx="32" ry="30" fill="#3a3a3a" /><circle cy="-26" r="18" fill="#3a3a3a" /><ellipse cy="-20" rx="11" ry="9" fill="#6a6a6a" /><circle cx="-6" cy="-28" r="2.5" fill="#fff" /><circle cx="6" cy="-28" r="2.5" fill="#fff" /></g>,
  '🔔': <g><path d="M-30 24 q4 -10 4 -30 q0 -26 26 -26 q26 0 26 26 q0 20 4 30z" fill="#f2c94c" stroke="#a8843a" strokeWidth="3" /><circle cy="32" r="7" fill="#a8843a" /></g>,
  '🤰': <g><circle cy="-30" r="13" fill={piel} /><path d="M-14 -16 h22 q30 16 4 46 h-26z" fill="#c86a9a" /><path d="M-10 30 v16 M6 30 v16" stroke={T} strokeWidth="7" /></g>,
  '🍉': <g><path d="M-44 -6 a44 44 0 0 0 88 0z" fill="#4f8a3c" /><path d="M-38 -6 a38 38 0 0 0 76 0z" fill="#e8505a" />{[-16, 0, 16].map((x) => <ellipse key={x} cx={x} cy="10" rx="2.5" ry="4" fill={T} />)}</g>,
  '🌬️': <g stroke="#7aa0c0" strokeWidth="6" fill="none" strokeLinecap="round"><path d="M-40 -14 h46 a12 12 0 1 0 -12 -12" /><path d="M-40 4 h62 a12 12 0 1 1 -12 12" /><path d="M-40 22 h30" /></g>,
  '🍽️': <g><circle r="34" fill="#fff" stroke="#bbb" strokeWidth="3" /><circle r="22" fill="none" stroke="#ddd" strokeWidth="2" /><path d="M-44 -24 v48 M44 -24 v48" stroke="#999" strokeWidth="4" /></g>,
  '🚬': <g transform="rotate(-20)"><rect x="-40" y="-6" width="64" height="12" fill="#fff" stroke="#999" /><rect x="24" y="-6" width="16" height="12" fill="#e8a040" /><path d="M-40 -14 q-6 -10 0 -20" stroke="#bbb" strokeWidth="3" fill="none" /></g>,
  '🦟': <g><ellipse rx="22" ry="7" fill="#555" /><circle cx="24" cy="-2" r="7" fill="#555" /><path d="M30 0 l16 6" stroke="#555" strokeWidth="2" /><ellipse cx="-4" cy="-14" rx="16" ry="7" fill="#dff0fa" stroke="#9ab" /><path d="M-10 6 l-14 26 M0 6 l-4 30 M10 6 l8 26" stroke="#555" strokeWidth="2" /></g>,
  '🩹': <g transform="rotate(-30)"><rect x="-44" y="-14" width="88" height="28" rx="14" fill="#e8c09a" /><rect x="-14" y="-14" width="28" height="28" fill="#f6dcc0" /></g>,
  '🤒': <g>{cara('M-10 20 q10 -6 20 0', ojosN, '#f0a090')}<rect x="-4" y="14" width="34" height="6" rx="3" fill="#fff" stroke="#999" transform="rotate(-20)" /></g>,
  '🔎': DIB['🔍'],
  '🎯': <g>{[40, 28, 16, 6].map((r, k) => <circle key={r} r={r} fill={k % 2 ? '#fff' : '#d83a2a'} />)}</g>,
  '🛠️': <g><rect x="-6" y="-40" width="12" height="80" rx="4" fill="#888" transform="rotate(45)" /><rect x="-6" y="-40" width="12" height="80" rx="4" fill="#a8743a" transform="rotate(-45)" /></g>,
  '📣': <g><path d="M-30 -12 L20 -34 V34 L-30 12Z" fill="#d83a2a" /><rect x="-40" y="-12" width="12" height="24" fill="#a02a2a" /></g>,
  '🦷': <path d="M-26 -30 q26 -14 52 0 q6 30 -6 70 q-8 4 -12 -24 q-8 -6 -16 0 q-4 28 -12 24 q-12 -40 -6 -70z" fill="#fafaf4" stroke="#bbb" strokeWidth="3" />,
  '💥': <path d="M0 -46 L10 -16 L40 -30 L22 -2 L46 10 L16 14 L22 44 L0 22 L-22 44 L-16 14 L-46 10 L-22 -2 L-40 -30 L-10 -16Z" fill="#f6a030" stroke="#d83a2a" strokeWidth="3" />,
  '🫙': frasco('#e8f0f4', '#a8743a'),
  '🍊': <g><circle r="36" fill="#f08a2a" /><path d="M0 -36 q8 -12 18 -6" stroke="#4f8a3c" strokeWidth="5" fill="none" /></g>,
  '🧼': <g><rect x="-36" y="-14" width="72" height="34" rx="12" fill="#f6a0c0" />{[[-20, -26, 8], [0, -34, 6], [18, -26, 9]].map(([x, y, r], k) => <circle key={k} cx={x} cy={y} r={r} fill="none" stroke="#8ac0e0" strokeWidth="3" />)}</g>,
  '⚠️': <g><path d="M0 -42 L44 36 H-44Z" fill="#f2c94c" stroke={T} strokeWidth="4" strokeLinejoin="round" /><rect x="-4" y="-16" width="8" height="30" fill={T} /><circle cy="24" r="5" fill={T} /></g>,
  '🫧': <g fill="none" stroke="#7ab0d8" strokeWidth="4">{[[-14, 8, 22], [18, -14, 14], [16, 22, 10]].map(([x, y, r], k) => <circle key={k} cx={x} cy={y} r={r} />)}</g>,
  '👃': <path d="M-6 -40 q-10 40 -26 56 q0 20 22 16 q10 8 20 0 q20 4 20 -16 q-16 -16 -20 -56z" fill={piel} stroke="#a8784a" strokeWidth="3" />,
  '🤝': <g><path d="M-46 0 l20 -16 l26 10 l26 -10 l20 16 l-20 22 l-26 -10 l-26 10z" fill={piel} stroke="#a8784a" strokeWidth="3" /></g>,
  '🍾': <g transform="rotate(20)"><rect x="-14" y="-10" width="28" height="54" rx="6" fill="#3a7a4a" /><rect x="-6" y="-40" width="12" height="32" fill="#3a7a4a" /><rect x="-8" y="-46" width="16" height="8" fill="#e8c23a" /></g>,
  '🌾': <g stroke="#c8a040" strokeWidth="4" fill="#e8c86a">{[-14, 0, 14].map((x) => <g key={x}><path d={`M${x} 44 q-4 -40 ${x / 2} -70`} fill="none" />{[-30, -18, -6].map((y) => <ellipse key={y} cx={x / 2 + (x ? x / 4 : 0)} cy={y} rx="5" ry="9" />)}</g>)}</g>,
  '♪': <text y="14" textAnchor="middle" fontSize="60" fill={T}>♪</text>,
  '♫': <text y="14" textAnchor="middle" fontSize="60" fill={T}>♫</text>,
  '💨': <g stroke="#9ab0c0" strokeWidth="6" fill="none" strokeLinecap="round"><path d="M-40 -12 h50 a10 10 0 1 0 -10 -10" /><path d="M-30 8 h56" /><path d="M-40 26 h34" /></g>,
  '🐠': <g><path d="M-36 0 q30 -36 64 0 q-34 36 -64 0z" fill="#f08a2a" /><path d="M-36 0 l-14 -16 v32z" fill="#e06a1a" /><path d="M-6 -22 v44 M10 -20 v40" stroke="#fff" strokeWidth="5" /><circle cx="16" cy="-4" r="4" fill={T} /></g>,
  '✊': <path d="M-28 -10 q0 -16 14 -16 h30 q14 0 14 16 v24 q0 26 -30 26 q-28 0 -28 -26z" fill={piel} stroke="#a8784a" strokeWidth="3" />,
  '🛍️': <g><path d="M-30 -14 h60 l-6 58 h-48z" fill="#e07a5f" /><path d="M-14 -14 q14 -34 28 0" stroke={T} strokeWidth="4" fill="none" /></g>,
  '🍂': <g><path d="M-30 30 q-10 -50 40 -64 q14 40 -40 64z" fill="#c8782e" /><path d="M-30 30 l30 -50" stroke="#8a4a1a" strokeWidth="3" /></g>,
  '🥕': <g><path d="M-36 34 L22 -20 q16 6 10 22z" fill="#f08a2a" /><path d="M26 -22 q4 -20 18 -22 M26 -22 q16 -8 20 4" stroke="#4f8a3c" strokeWidth="5" fill="none" /></g>,
  '🔄': DIB['🔁'],
  '🥦': <g><rect x="-6" y="0" width="12" height="40" fill="#8aba5a" /><circle cx="-16" cy="-8" r="16" fill="#3f8a3c" /><circle cx="14" cy="-10" r="18" fill="#3f8a3c" /><circle cy="-24" r="16" fill="#4f9a4c" /></g>,
  '🥑': <g><path d="M0 -42 q30 20 26 50 q-4 32 -26 32 q-22 0 -26 -32 q-4 -30 26 -50z" fill="#4f8a3c" /><path d="M0 -30 q22 18 18 40 q-2 24 -18 24 q-16 0 -18 -24 q-4 -22 18 -40z" fill="#d8e88a" /><circle cy="14" r="11" fill="#8a5a2a" /></g>,
  '🌋': <g><path d="M-46 40 L-14 -24 H14 L46 40Z" fill="#7a6a5a" /><path d="M-14 -24 q-6 -16 6 -22 q6 10 8 0 q12 8 14 22z" fill="#e8602a" /><path d="M-6 -24 l-10 40 M6 -24 l12 36" stroke="#e8602a" strokeWidth="5" /></g>,
  '⛏️': <g><rect x="-4" y="-30" width="8" height="74" rx="3" fill="#a8743a" transform="rotate(30)" /><path d="M-40 -14 q34 -34 74 -6 q-36 -14 -74 6z" fill="#888" stroke={T} strokeWidth="2" /></g>,
  '🚧': <g><rect x="-40" y="-18" width="80" height="26" fill="#f2c94c" stroke={T} strokeWidth="2" />{[-30, -6, 18].map((x) => <path key={x} d={`M${x} -18 l14 0 l-14 26 h-10z`} fill={T} />)}<path d="M-30 8 v34 M30 8 v34" stroke="#888" strokeWidth="6" /></g>,
  '💡': <g><path d="M-24 -10 a24 24 0 1 1 48 0 q0 14 -12 24 v10 h-24 v-10 q-12 -10 -12 -24z" fill="#f6e070" stroke="#a8842a" strokeWidth="3" /><rect x="-12" y="26" width="24" height="12" fill="#999" /></g>,
  '😨': cara('M-12 22 q12 -10 24 0', <g><circle cx="-14" cy="-8" r="8" fill="#fff" stroke={T} strokeWidth="2" /><circle cx="14" cy="-8" r="8" fill="#fff" stroke={T} strokeWidth="2" /><circle cx="-14" cy="-8" r="3" fill={T} /><circle cx="14" cy="-8" r="3" fill={T} /></g>, '#b8d0e8'),
  '😌': cara('M-14 14 q14 12 28 0', <g><path d="M-22 -8 q8 6 16 0 M6 -8 q8 6 16 0" stroke={T} strokeWidth="4" fill="none" /></g>),
  '😳': cara('M-6 20 h12', <g><circle cx="-14" cy="-8" r="9" fill="#fff" stroke={T} strokeWidth="2" /><circle cx="14" cy="-8" r="9" fill="#fff" stroke={T} strokeWidth="2" /><circle cx="-14" cy="-8" r="4" fill={T} /><circle cx="14" cy="-8" r="4" fill={T} /><circle cx="-26" cy="10" r="7" fill="#f08a8a" /><circle cx="26" cy="10" r="7" fill="#f08a8a" /></g>),
  '💓': <g>{DIB2heart()}</g>,
  '🐇': <g><ellipse cy="12" rx="28" ry="22" fill="#e8e4dc" /><circle cx="22" cy="-8" r="14" fill="#e8e4dc" /><ellipse cx="16" cy="-34" rx="5" ry="16" fill="#e8e4dc" /><ellipse cx="28" cy="-32" rx="5" ry="16" fill="#e8e4dc" /><circle cx="28" cy="-10" r="2.5" fill={T} /><circle cx="-28" cy="10" r="7" fill="#fff" /></g>,
  '🌦️': <g><g transform="translate(14 -14) scale(0.6)">{DIB['🌞']}</g><g transform="translate(-6 6) scale(0.8)">{DIB['☁️']}</g>{[-16, 0].map((x) => <line key={x} x1={x} y1="34" x2={x - 5} y2="46" stroke="#3f7fc1" strokeWidth="4" />)}</g>,
}
function DIB2heart() { return <path d="M0 36 C-50 0 -36 -40 -10 -34 C0 -32 0 -24 0 -20 C0 -24 0 -32 10 -34 C36 -40 50 0 0 36Z" fill="#e05a7a"><animateTransform attributeName="transform" type="scale" values="1;1.12;1" dur="0.7s" repeatCount="indefinite" /></path> }
Object.assign(DIB, DIB2)

const SEG = typeof Intl !== 'undefined' && 'Segmenter' in Intl ? new Intl.Segmenter('es', { granularity: 'grapheme' }) : null
/** divide en grafemas (un emoji compuesto cuenta como uno) */
export function grafemas(t: string): string[] {
  return SEG ? Array.from(SEG.segment(t), (x) => x.segment) : Array.from(t)
}
// los signos de texto (✓ ✔ ✗ ✘ ♂ ♀) se quedan como letra, con su color
const ES_EMOJI = /(?![✓✔✗✘♂♀])\p{Extended_Pictographic}/u
export const esEmoji = (g: string) => ES_EMOJI.test(g)
const dibujo = (e: string) => DIB[e] ?? DIB[e.replace(/️/g, '')] ?? DIB[e + '️']

/** Dibujo en el lugar de un emoji: (x, y) es la línea base del texto que reemplaza; s, el tamaño de letra. Varios emojis seguidos van en fila. */
export function Icono({ e, x, y, s = 24, mueve = false }: { e: string; x: number | string; y: number | string; s?: number | string; mueve?: boolean }) {
  const t = Number(s)
  if (!ES_EMOJI.test(String(e))) return <text x={x} y={y} textAnchor="middle" fontSize={t}>{e}</text>
  const gs = grafemas(String(e)).filter((g) => g.trim())
  const cx = Number(x), cy = Number(y) - t * 0.35
  const k = (t * 1.3) / 100
  const paso = t * 1.15
  return (
    <g>
      {gs.map((g, n) => {
        const d = dibujo(g)
        const px = cx + (n - (gs.length - 1) / 2) * paso
        if (!d) return <text key={n} x={px} y={Number(y)} textAnchor="middle" fontSize={t}>{g}</text>
        return (
          <g key={n} transform={`translate(${px} ${cy}) scale(${k})`}>
            {mueve ? <g>{d}<animateTransform attributeName="transform" type="translate" values="0 0;0 -6;0 0" dur="2.4s" repeatCount="indefinite" /></g> : d}
          </g>
        )
      })}
    </g>
  )
}

/**
 * Para los ayudantes de texto de las escenas: si el texto empieza con emojis, los dibuja como íconos a la izquierda
 * y corre el texto. `pintar(texto, x)` dibuja el <text> normal.
 */
export function conIcono(t: string | undefined, x: number, y: number, s: number, pintar: (t: string, x: number) => ReactNode, ancla: 'start' | 'middle' | 'end' = 'middle'): ReactNode {
  const texto = String(t ?? '')
  if (!ES_EMOJI.test(texto)) return pintar(texto, x)
  const gs = grafemas(texto)
  let n = 0
  while (n < gs.length && (esEmoji(gs[n]) || gs[n] === '️')) n++
  if (n === 0) return pintar(texto, x)
  const ico = gs.slice(0, n).join('')
  const resto = gs.slice(n).join('').trimStart()
  if (!resto) return <Icono e={ico} x={x} y={y} s={s} />
  const wi = n * s * 1.15, gap = s * 0.35, wt = resto.length * s * 0.55
  const ini = ancla === 'middle' ? x - (wi + gap + wt) / 2 : ancla === 'end' ? x - (wi + gap + wt) : x
  const tx = ancla === 'middle' ? ini + wi + gap + wt / 2 : ancla === 'end' ? x : ini + wi + gap
  return <g><Icono e={ico} x={ini + wi / 2} y={y} s={s} />{pintar(resto, tx)}</g>
}
