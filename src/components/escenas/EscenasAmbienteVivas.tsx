import type { ReactNode } from 'react'
import { Lienzo, idx, suave } from './Molecula.tsx'
import { conIcono } from './Iconos.tsx'
// Escenas vivas del área 5 de biología (dinámicas ambientales) que reemplazan tarjetas con emojis (28 nov 2026).

const TINTA = '#3a3a3a'
const ROJO = '#c43c3c'
const AZUL = '#3f7fc1'
const VERDE = '#4f8a3c'

/** texto con borde blanco, legible sobre el dibujo */
export function Tx({ x, y, t, c = TINTA, s = 12, peso = 800, a = 'middle' }: { x: number; y: number; t: string; c?: string; s?: number; peso?: number; a?: 'start' | 'middle' | 'end' }) {
  return conIcono(t, x, y, s, (tt, xx) => <text x={xx} y={y} textAnchor={a} fontSize={s} fontWeight={peso} fill={c} stroke={c === '#fff' ? '#1a1a1a' : '#fff'} strokeWidth="3" paintOrder="stroke">{tt}</text>, a)
}
export function G({ si, children, o = 0 }: { si: boolean; children: ReactNode; o?: number }) {
  return <g style={{ transition: 'opacity 0.8s ease', opacity: si ? 1 : o }}>{children}</g>
}
export function Arbol({ x, y, k = 1, c = '#4f8f4f' }: { x: number; y: number; k?: number; c?: string }) {
  return <g transform={`translate(${x} ${y}) scale(${k})`}><rect x="-4" y="-40" width="8" height="40" fill="#7a5a3a" /><circle cy="-50" r="20" fill={c} /><circle cx="-13" cy="-40" r="13" fill={c} /><circle cx="13" cy="-40" r="13" fill={c} /></g>
}
export function Casa({ x, y, k = 1, c = '#e8d3a8', techo = '#b5462c' }: { x: number; y: number; k?: number; c?: string; techo?: string }) {
  return <g transform={`translate(${x} ${y}) scale(${k})`}><rect x="-18" y="-24" width="36" height="24" fill={c} stroke={TINTA} strokeWidth="1.5" /><path d="M-24 -22 L0 -42 L24 -22 Z" fill={techo} stroke={TINTA} strokeWidth="1.5" /><rect x="-5" y="-14" width="10" height="14" fill="#7a5a3a" /></g>
}
export function Persona({ x, y, k = 1, c = '#3f6fb8' }: { x: number; y: number; k?: number; c?: string }) {
  return <g transform={`translate(${x} ${y}) scale(${k})`}><circle cy="-30" r="6" fill="#c98f62" /><path d="M-7 -23 h14 v14 h-14 z" fill={c} /><path d="M-6 -9 l-2 9 M6 -9 l2 9" stroke={TINTA} strokeWidth="3" strokeLinecap="round" /></g>
}
function Gota({ x, y, k = 1, c = AZUL }: { x: number; y: number; k?: number; c?: string }) {
  return <path transform={`translate(${x} ${y}) scale(${k})`} d="M0 -10 C6 -2 7 3 0 7 C-7 3 -6 -2 0 -10 Z" fill={c} />
}
function Nube({ x, y, k = 1, c = '#fff' }: { x: number; y: number; k?: number; c?: string }) {
  return <g transform={`translate(${x} ${y}) scale(${k})`} fill={c}><circle r="16" /><circle cx="18" cy="4" r="13" /><circle cx="-18" cy="5" r="12" /><rect x="-30" y="4" width="60" height="13" rx="6" /></g>
}
function Sol({ x, y, k = 1 }: { x: number; y: number; k?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${k})`}>{Array.from({ length: 8 }, (_, a) => <line key={a} x1="0" y1="-24" x2="0" y2="-32" stroke="#e8a530" strokeWidth="3" strokeLinecap="round" transform={`rotate(${a * 45})`} />)}<circle r="18" fill="#f6c445" /></g>
}
/** gotas que caen sin parar (SVG animado) */
function Lluvia({ x0, x1, y0, y1, n = 10 }: { x0: number; x1: number; y0: number; y1: number; n?: number }) {
  return <g>{Array.from({ length: n }, (_, k) => { const x = x0 + ((x1 - x0) * k) / (n - 1); return <line key={k} x1={x} y1={y0} x2={x - 3} y2={y0 + 9} stroke={AZUL} strokeWidth="2"><animateTransform attributeName="transform" type="translate" from={`0 ${(k * 7) % 20}`} to={`-6 ${y1 - y0}`} dur={`${0.8 + (k % 3) * 0.15}s`} repeatCount="indefinite" /></line> })}</g>
}

/* ── Huella hídrica: el agua escondida ──────────────────────────────── */

const HH = ['cafe', 'camiseta', 'carne', 'ducha']
const HH_L = [130, 2500, 15000, 100]
export function EscenaHuellaHidrica({ fase }: { fase: string }) {
  const i = idx(HH, fase)
  const alto = (l: number) => ((Math.log10(l) - 1.5) / 2.8) * 200
  const h = alto(HH_L[i])
  return (
    <Lienzo etiqueta={`Huella hídrica: ${fase}`} fondo="#eef4f7">
      <rect x="0" y="255" width="400" height="45" fill="#d9cdb5" />
      {/* objetos */}
      <G si={i === 0}><g transform="translate(110 215)"><rect x="-26" y="-30" width="52" height="40" rx="6" fill="#fff" stroke={TINTA} strokeWidth="2" /><path d="M26 -20 q16 0 16 12 q0 12 -16 12" fill="none" stroke={TINTA} strokeWidth="3" /><rect x="-22" y="-26" width="44" height="8" fill="#5a3a20" /><path d="M-10 -40 q6 -8 0 -16 M6 -40 q6 -8 0 -16" stroke="#aaa" strokeWidth="2" fill="none" /></g></G>
      <G si={i === 1}><path transform="translate(110 215)" d="M-20 -50 L-42 -36 L-34 -20 L-24 -26 L-24 20 L24 20 L24 -26 L34 -20 L42 -36 L20 -50 Q0 -38 -20 -50 Z" fill="#e07a5f" stroke={TINTA} strokeWidth="2" /></G>
      <G si={i === 2}><g transform="translate(110 210)"><ellipse rx="42" ry="26" fill="#b5462c" stroke={TINTA} strokeWidth="2" /><path d="M-30 -8 q30 -14 58 4" stroke="#f3d2c4" strokeWidth="6" fill="none" /><ellipse cx="16" cy="6" rx="8" ry="6" fill="#f3d2c4" /></g></G>
      <G si={i === 3}><g transform="translate(110 150)"><path d="M-6 -40 v20 h-20" stroke="#888" strokeWidth="6" fill="none" /><ellipse cx="-30" cy="-16" rx="18" ry="6" fill="#999" />{[-42, -34, -26, -18].map((x, k) => <line key={x} x1={x} y1="-6" x2={x - 4} y2="90" stroke={AZUL} strokeWidth="2" strokeDasharray="6 8"><animate attributeName="stroke-dashoffset" from="0" to="-28" dur={`${0.5 + k * 0.1}s`} repeatCount="indefinite" /></line>)}</g></G>
      <Tx x={110} y={282} t={['una taza de café', 'una camiseta de algodón', '1 kg de carne de res', 'una ducha de 10 minutos'][i]} s={13} />
      {/* tanque de agua escondida */}
      <rect x="230" y="40" width="120" height="215" rx="6" fill="#fff" stroke={TINTA} strokeWidth="2.5" />
      <rect x="232" y={253 - h} width="116" height={h} fill="#7fb5e0" style={{ transition: suave }} />
      <rect x="232" y={253 - h} width="116" height="6" fill="#a9d0ee" style={{ transition: suave }} />
      {[100, 1000, 10000].map((l) => <g key={l}><line x1="350" x2="360" y1={253 - alto(l)} y2={253 - alto(l)} stroke={TINTA} strokeWidth="1.5" /><Tx x={364} y={257 - alto(l)} t={`${l.toLocaleString('es-CO')} L`} s={9} a="start" peso={600} /></g>)}
      <Tx x={290} y={Math.max(60, 245 - h)} t={`≈ ${HH_L[i].toLocaleString('es-CO')} litros`} s={15} c="#1f4f7a" />
      <Gota x={290} y={30} k={1.2} />
      <Tx x={200} y={22} t="el agua que se gastó para producirlo" s={11} c="#1f4f7a" peso={700} />
    </Lienzo>
  )
}

/* ── La materia se recicla: el viaje de un átomo de carbono ───────── */

const CA = ['atmosfera', 'seres-vivos', 'suelo', 'agua', 'rocas']
const CA_P: [number, number][] = [[200, 50], [130, 150], [150, 248], [320, 225], [250, 285]]
export function EscenaViajeAtomo({ fase }: { fase: string }) {
  const i = idx(CA, fase)
  const [x, y] = CA_P[i]
  return (
    <Lienzo etiqueta={`El viaje de un átomo: ${fase}`} fondo="#dfeef7">
      <rect x="0" y="215" width="270" height="55" fill="#8a6a45" />
      <rect x="270" y="205" width="130" height="65" fill="#5f9fd6" />
      <rect x="0" y="270" width="400" height="30" fill="#8d8781" />
      {[20, 70, 140, 210, 300, 360].map((rx) => <ellipse key={rx} cx={rx} cy="284" rx="22" ry="8" fill="#a39d96" />)}
      <rect x="0" y="210" width="270" height="8" fill="#6a9a4a" />
      <Arbol x={80} y={212} k={1.5} />
      <g transform="translate(170 205)"><ellipse rx="26" ry="14" fill="#d9c9a8" stroke={TINTA} strokeWidth="1.5" /><circle cx="26" cy="-10" r="9" fill="#d9c9a8" stroke={TINTA} strokeWidth="1.5" />{[-16, -6, 8, 18].map((lx) => <line key={lx} x1={lx} y1="10" x2={lx} y2="22" stroke={TINTA} strokeWidth="3" />)}<circle cx="-6" cy="-2" r="5" fill="#5a4a3a" /></g>
      <Nube x={300} y={60} k={0.9} />
      <Sol x={50} y={45} k={0.8} />
      {/* depósitos resaltados */}
      <G si={i === 0}><rect x="2" y="2" width="396" height="100" rx="8" fill="none" stroke="#f0a030" strokeWidth="3" strokeDasharray="6 5" /></G>
      <G si={i === 1}><rect x="45" y="110" width="160" height="120" rx="8" fill="none" stroke="#f0a030" strokeWidth="3" strokeDasharray="6 5" /></G>
      <G si={i === 2}><rect x="2" y="216" width="266" height="54" rx="4" fill="none" stroke="#f0a030" strokeWidth="3" strokeDasharray="6 5" /></G>
      <G si={i === 3}><rect x="272" y="206" width="126" height="63" rx="4" fill="none" stroke="#f0a030" strokeWidth="3" strokeDasharray="6 5" /></G>
      <G si={i === 4}><rect x="2" y="271" width="396" height="27" rx="4" fill="none" stroke="#f0a030" strokeWidth="3" strokeDasharray="6 5" /></G>
      {/* el átomo viaja */}
      <g style={{ transition: 'transform 1.4s cubic-bezier(.45,.05,.25,1)', transform: `translate(${x}px, ${y}px)` }}>
        <circle r="13" fill="#3a3a3a" stroke="#f6d55c" strokeWidth="4"><animate attributeName="r" values="12;15;12" dur="1.6s" repeatCount="indefinite" /></circle>
        <text y="4.5" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">C</text>
      </g>
      <Tx x={i === 0 ? 200 : 255} y={i === 0 ? 125 : 120} t={['en el aire, como CO₂', 'la planta lo toma; la vaca se la come', 'los descomponedores lo devuelven', 'disuelto en ríos y océanos', 'en las rocas: el depósito más lento'][i]} s={12} c="#7a4a00" />
    </Lienzo>
  )
}

/* ── Tiempo y clima ─────────────────────────────────────────────────── */

const TC = ['tiempo', 'clima']
// lluvia típica del Huila: dos temporadas (abril-mayo y octubre-noviembre); valores de ejemplo
const LLUVIA = [70, 90, 140, 190, 150, 70, 40, 35, 70, 180, 200, 120]
export function EscenaTiempoClima({ fase }: { fase: string }) {
  const i = idx(TC, fase)
  return (
    <Lienzo etiqueta={`Tiempo y clima: ${fase}`} fondo={i === 0 ? '#c9d6df' : '#f4f1ea'}>
      <G si={i === 0}>
        <rect x="0" y="210" width="400" height="90" fill="#6a9a4a" />
        <Casa x={120} y={222} k={1.3} /><Casa x={190} y={218} k={1} c="#f0e2c0" /><Arbol x={300} y={215} k={1.2} />
        <Nube x={150} y={70} k={1.6} c="#8a96a3" /><Nube x={280} y={55} k={1.2} c="#9aa5b1" />
        <Lluvia x0={110} x1={320} y0={95} y1={205} n={14} />
        <g transform="translate(345 60)"><circle r="26" fill="#fff" stroke={TINTA} strokeWidth="2.5" /><line y2="-16" stroke={TINTA} strokeWidth="3" strokeLinecap="round" /><line x2="13" y2="6" stroke={TINTA} strokeWidth="3" strokeLinecap="round" /></g>
        <Tx x={200} y={268} t="«Hoy, a las 3 de la tarde, llueve en Tarqui»" s={13} />
        <Tx x={200} y={288} t="TIEMPO: lo que pasa ahora; cambia en horas" s={12} c="#1f4f7a" />
      </G>
      <G si={i === 1}>
        <line x1="40" y1="230" x2="380" y2="230" stroke={TINTA} strokeWidth="2" />
        {LLUVIA.map((v, k) => (
          <g key={k}>
            <rect x={48 + k * 27} y={230 - v * 0.8} width="20" height={v * 0.8} rx="3" fill={v > 130 ? AZUL : '#9cc3e4'} style={{ transition: suave, transformOrigin: `0 230px`, transform: i === 1 ? 'scaleY(1)' : 'scaleY(0)' }} />
            <Tx x={58 + k * 27} y={246} t={'EFMAMJJASOND'[k]} s={11} peso={700} />
          </g>
        ))}
        <Tx x={200} y={38} t="Lluvia de cada mes, promedio de unos 30 años" s={13} />
        <Tx x={133} y={60} t="temporada de lluvias" s={11} c={AZUL} /><Tx x={310} y={60} t="temporada de lluvias" s={11} c={AZUL} />
        <Tx x={220} y={190} t="seco" s={11} c="#b07a2a" />
        <Tx x={200} y={278} t="CLIMA: lo que suele pasar; cambia muy despacio" s={12} c="#1f4f7a" />
      </G>
    </Lienzo>
  )
}

/* ── Mitigar y adaptarse ────────────────────────────────────────────── */

const MA = ['problema', 'mitigar', 'adaptarse']
export function EscenaMitigarAdaptar({ fase }: { fase: string }) {
  const i = idx(MA, fase)
  return (
    <Lienzo etiqueta={`Cambio climático: ${fase}`} fondo={i === 0 ? '#f3e0cf' : '#e4eff4'}>
      <rect x="0" y="215" width="400" height="85" fill="#7fae5a" />
      <path d="M0 255 Q100 245 200 262 T400 250 V300 H0 Z" fill="#5f9fd6" />
      {/* fábrica y humo */}
      <g transform="translate(70 215)"><rect x="-30" y="-40" width="60" height="40" fill="#b8b0a6" stroke={TINTA} strokeWidth="1.5" /><rect x="10" y="-80" width="12" height="40" fill="#8f877e" /></g>
      <g style={{ transition: suave, opacity: i === 1 ? 0.15 : 1 }}>{[0, 1, 2].map((k) => <circle key={k} cx={86 + k * 12} cy={120 - k * 22} r={12 + k * 5} fill="#7a7068" opacity="0.7"><animate attributeName="cy" values={`${125 - k * 22};${110 - k * 22};${125 - k * 22}`} dur="3s" repeatCount="indefinite" /></circle>)}</g>
      <Tx x={95} y={50} t="CO₂" s={14} c={i === 1 ? '#9a9a9a' : ROJO} />
      {/* árboles talados o sembrados */}
      <G si={i !== 1}>{[180, 215, 250].map((x) => <rect key={x} x={x - 5} y="203" width="10" height="12" fill="#7a5a3a" />)}</G>
      <G si={i === 1}>{[180, 215, 250].map((x) => <Arbol key={x} x={x} y={215} k={0.9} />)}</G>
      <G si={i === 1}><g transform="translate(320 205)"><rect x="-30" y="-24" width="60" height="22" fill="#2d4f7a" stroke={TINTA} strokeWidth="1.5" transform="skewX(-15)" /><line x1="-30" y1="-13" x2="28" y2="-13" stroke="#8fb5e0" /><line x1="0" y1="-2" x2="0" y2="10" stroke={TINTA} strokeWidth="3" /></g><Sol x={360} y={45} k={0.8} /><Tx x={300} y={160} t="energía solar" s={11} c={VERDE} /><Tx x={215} y={140} t="sembrar y no talar" s={11} c={VERDE} /></G>
      {/* adaptación: casa en alto, tanque de lluvia */}
      <G si={i === 2}>
        <path d="M250 215 Q300 160 360 170 L400 175 V215 Z" fill="#6a9a4a" />
        <Casa x={330} y={176} k={1.1} />
        <g transform="translate(372 176)"><rect x="-10" y="-28" width="20" height="28" rx="3" fill="#5f9fd6" stroke={TINTA} strokeWidth="1.5" /><path d="M-24 -40 L-10 -28" stroke="#888" strokeWidth="2" /></g>
        <Tx x={290} y={125} t="casa en alto y tanque de lluvia" s={11} c="#1f4f7a" />
        {[150, 175, 200].map((x) => <g key={x}><line x1={x} y1="214" x2={x} y2="190" stroke={VERDE} strokeWidth="3" /><ellipse cx={x} cy="188" rx="6" ry="10" fill="#d9b84a" /></g>)}
        <Tx x={175} y={175} t="cultivos resistentes" s={11} c={VERDE} />
      </G>
      <Tx x={200} y={290} t={['más CO₂ → la Tierra se calienta', 'MITIGAR: emitir menos y capturar CO₂', 'ADAPTARSE: prepararse para lo que ya cambió'][i]} s={13} c={i === 0 ? ROJO : '#1f4f7a'} />
    </Lienzo>
  )
}

/* ── Tipos de contaminantes ─────────────────────────────────────────── */

const TCO = ['quimico', 'biologico', 'fisico']
export function EscenaContaminantes({ fase }: { fase: string }) {
  const i = idx(TCO, fase)
  return (
    <Lienzo etiqueta={`Contaminantes: ${fase}`} fondo="#e8eef0">
      <rect x="0" y="180" width="400" height="120" fill="#8fbf6a" />
      <path d="M0 230 Q120 215 220 240 T400 235 V275 Q300 285 200 270 T0 268 Z" fill={['#7aa86a', '#8a8a5a', '#5f9fd6'][i]} style={{ transition: 'fill 1s' }} />
      {/* químico: fumigación y caneca */}
      <G si={i === 0} o={0.18}>
        <g transform="translate(80 70)"><path d="M-30 0 h50 l14 -8 v14 h-64 z" fill="#c9c2b6" stroke={TINTA} strokeWidth="1.5" /><rect x="-12" y="-4" width="30" height="3" fill={TINTA} /></g>
        {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={60 + k * 10} cy={95 + k * 14} r={8 + k * 2} fill="#c8d35a" opacity="0.45"><animate attributeName="cy" values={`${95 + k * 14};${110 + k * 14}`} dur="2s" repeatCount="indefinite" /></circle>)}
        <g transform="translate(140 222)"><rect x="-12" y="-28" width="24" height="30" rx="3" fill="#d04a2a" stroke={TINTA} strokeWidth="1.5" /><path d="M10 0 q10 10 20 18" stroke="#7a3fa0" strokeWidth="4" fill="none" /></g>
        <Tx x={100} y={40} t="pesticidas, mercurio, humo" s={11} c={ROJO} />
      </G>
      {/* biológico: tubo de aguas negras */}
      <G si={i === 1} o={0.18}>
        <rect x="200" y="185" width="70" height="14" fill="#8a8a8a" stroke={TINTA} strokeWidth="1.5" />
        <path d="M270 192 q14 4 16 40" stroke="#6a5a30" strokeWidth="9" fill="none" />
        {[[250, 250], [290, 245], [320, 258], [230, 262]].map(([x, y], k) => <g key={k} transform={`translate(${x} ${y})`}><ellipse rx="9" ry="5" fill="#7a5aa0" /><path d="M-9 0 q-6 -4 -10 2" stroke="#7a5aa0" strokeWidth="2" fill="none" /><animateTransform attributeName="transform" type="translate" values={`${x} ${y};${x + 6} ${y - 3};${x} ${y}`} dur="1.5s" repeatCount="indefinite" /></g>)}
        <Tx x={245} y={170} t="microorganismos de las aguas negras" s={11} c="#5a3a8a" />
      </G>
      {/* físico: ruido, calor y plástico */}
      <G si={i === 2} o={0.18}>
        <g transform="translate(330 120)"><rect x="-16" y="-24" width="32" height="48" rx="4" fill="#444" /><circle cy="6" r="10" fill="#777" /><circle cy="-12" r="5" fill="#777" />{[22, 34, 46].map((r) => <path key={r} d={`M${r} -${r * 0.7} q${r * 0.5} ${r * 0.7} 0 ${r * 1.4}`} stroke="#e0a030" strokeWidth="3" fill="none"><animate attributeName="opacity" values="0;1;0" dur="1.2s" begin={`${r / 60}s`} repeatCount="indefinite" /></path>)}</g>
        {[[190, 255], [340, 250], [100, 258]].map(([x, y], k) => <g key={k} transform={`translate(${x} ${y}) rotate(${k * 40 - 30})`}><rect x="-6" y="-14" width="12" height="24" rx="4" fill="#cfe6f3" stroke="#5a7a8a" /><rect x="-3" y="-18" width="6" height="5" fill="#2f7fc1" /></g>)}
        <Tx x={330} y={70} t="ruido, calor, luz y plástico" s={11} c="#a0601a" />
      </G>
      <Tx x={200} y={292} t={['QUÍMICOS: sustancias que envenenan', 'BIOLÓGICOS: microbios que enferman', 'FÍSICOS: energía o materiales que dañan'][i]} s={13} />
    </Lienzo>
  )
}

/* ── ¿Cuánto tarda en degradarse? ───────────────────────────────────── */

const DG = ['semanas', 'meses', 'decadas', 'siglos', 'milenios']
export function EscenaDegradacion({ fase }: { fase: string }) {
  const i = idx(DG, fase)
  const objetos: { x: number; d: ReactNode; n: string }[] = [
    { x: 60, n: 'cáscara', d: <path d="M-22 4 q22 -24 44 -4 q-22 -10 -44 4 z" fill="#e8c840" stroke="#8a6a20" strokeWidth="1.5" /> },
    { x: 130, n: 'periódico', d: <g><rect x="-20" y="-12" width="40" height="26" fill="#f0ece0" stroke="#777" />{[-6, 0, 6].map((y) => <line key={y} x1="-14" x2="14" y1={y} y2={y} stroke="#999" />)}</g> },
    { x: 200, n: 'lata', d: <g><rect x="-12" y="-18" width="24" height="34" rx="3" fill="#c83a3a" stroke={TINTA} /><rect x="-12" y="-6" width="24" height="8" fill="#eee" /></g> },
    { x: 270, n: 'bolsa', d: <path d="M-18 -16 h36 l-4 32 h-28 z M-10 -16 q10 -14 20 0" fill="#e6f0f7" stroke="#6a8a9a" strokeWidth="1.5" /> },
    { x: 340, n: 'vidrio', d: <g><rect x="-10" y="-12" width="20" height="30" rx="4" fill="#6ab08a" stroke="#2a6a4a" /><rect x="-4" y="-24" width="8" height="13" fill="#6ab08a" stroke="#2a6a4a" /></g> },
  ]
  return (
    <Lienzo etiqueta={`Degradación: ${fase}`} fondo="#eef3f6">
      <rect x="0" y="120" width="400" height="180" fill="#8a6a45" />
      <rect x="0" y="112" width="400" height="10" fill="#6a9a4a" />
      {[[40, 170], [160, 260], [300, 160], [370, 270], [90, 280]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="4" fill="#5a3a20" />)}
      {objetos.map((o, k) => (
        <g key={k}>
          <g transform={`translate(${o.x} 200)`} style={{ transition: 'opacity 1.2s ease', opacity: k < i ? 0 : k === i ? 0.35 : 1 }}>{o.d}</g>
          <g style={{ transition: 'opacity 1.2s', opacity: k < i ? 0.3 : 1 }}><Tx x={o.x} y={k % 2 ? 228 : 240} t={o.n} s={10} c="#fff" peso={700} /></g>
          
        </g>
      ))}
      {/* reloj del tiempo que pasa */}
      <line x1="30" y1="60" x2="370" y2="60" stroke={TINTA} strokeWidth="3" />
      {DG.map((_, k) => <circle key={k} cx={60 + k * 70} cy="60" r="5" fill={k <= i ? '#e0a030' : '#fff'} stroke={TINTA} strokeWidth="2" style={{ transition: 'fill 0.6s' }} />)}
      <g style={{ transition: 'transform 1.2s cubic-bezier(.45,.05,.25,1)', transform: `translate(${60 + i * 70}px, 60px)` }}><path d="M0 -10 L-8 -24 H8 Z" fill="#e0a030" /></g>
      <Tx x={200} y={30} t={['Pasan unas semanas…', 'Pasan unos meses…', 'Pasan decenas de años…', 'Pasan cientos de años…', 'Pasan miles de años…'][i]} s={15} />
      <Tx x={200} y={95} t={['la cáscara ya se está volviendo suelo', 'el papel también se deshace', 'la lata se oxida poco a poco', 'la bolsa apenas se rompe en pedacitos', 'el vidrio sigue ahí… pero se puede reciclar'][i]} s={12} c="#7a4a00" />
    </Lienzo>
  )
}

/* ── Amenazas en Colombia (un corte del paisaje) ────────────────────── */

const AM = ['volcan', 'sismo', 'deslizamiento', 'avenida', 'inundacion', 'incendio']
export function EscenaAmenazasColombia({ fase }: { fase: string }) {
  const i = idx(AM, fase)
  const temblor = i === 1
  return (
    <Lienzo etiqueta={`Amenazas: ${fase}`} fondo={i === 5 ? '#f3dcc0' : '#dceaf2'}>
      <g style={{ animation: temblor ? 'temblor-am 0.18s linear infinite' : 'none' }}>
        {/* cordillera con volcán */}
        <path d="M0 230 L60 120 L95 70 L105 66 L115 70 L150 130 L200 180 L240 215 H0 Z" fill="#9a8f7e" />
        <path d="M95 70 L105 66 L115 70 L110 82 L100 82 Z" fill="#fff" />
        {/* ladera con casas */}
        <path d="M150 130 L240 215 L180 215 Z" fill="#7aa85a" />
        <G si={i === 2}><path d="M175 165 q20 25 10 50 h40 q-10 -20 -30 -55 z" fill="#8a6a45" /><Tx x={250} y={150} t="la ladera se viene abajo" s={11} c={ROJO} /></G>
        <Casa x={190} y={170} k={0.7} />
        {/* valle con río y pueblo */}
        <rect x="0" y="215" width="400" height="85" fill="#8fbf6a" />
        <path d={i === 4 ? 'M200 230 Q300 215 400 225 V300 H200 Z' : 'M220 245 Q300 238 400 248 V265 Q300 258 220 266 Z'} fill={i === 3 ? '#8a6a45' : '#5f9fd6'} style={{ transition: 'd 1.2s ease, fill 1s' }} />
        <Casa x={290} y={238} k={0.8} /><Casa x={340} y={240} k={0.8} c="#f0e2c0" />
        {/* incendio */}
        <G si={i === 5}>{[60, 100, 140].map((x, k) => <g key={x}><Arbol x={x} y={228} k={0.6} c="#a8923a" /><path d={`M${x - 14} 200 Q${x - 12} 172 ${x} 160 Q${x - 2} 178 ${x + 6} 184 Q${x + 12} 172 ${x + 10} 166 Q${x + 18} 182 ${x + 14} 200 Z`} fill="#e8602a" stroke="#f6c445" strokeWidth="2"><animate attributeName="opacity" values="1;0.6;1" dur={`${0.6 + k * 0.2}s`} repeatCount="indefinite" /></path></g>)}</G>
        {/* avenida torrencial: rocas en el agua */}
        <G si={i === 3}>{[240, 270, 310, 350].map((x) => <circle key={x} cx={x} cy={252} r="6" fill="#6a6560" />)}</G>
      </g>
      <G si={i === 0}><g transform="translate(105 60)">{[0, 1, 2].map((k) => <circle key={k} cx={k * 8 - 8} cy={-20 - k * 14} r={10 + k * 5} fill="#777" opacity="0.7"><animate attributeName="cy" values={`${-20 - k * 14};${-30 - k * 14}`} dur="2s" repeatCount="indefinite" /></circle>)}<path d="M-4 0 l-18 60 M4 0 l20 60" stroke="#e05a2a" strokeWidth="5" /></g></G>
      <G si={i === 1}><path d="M0 285 L80 275 L120 290 L200 280" stroke={ROJO} strokeWidth="3" fill="none" strokeDasharray="6 4" /></G>
      <style>{'@keyframes temblor-am { 0% { transform: translate(0,0) } 25% { transform: translate(-3px,1px) } 50% { transform: translate(3px,-1px) } 75% { transform: translate(-2px,0) } 100% { transform: translate(0,0) } }'}</style>
      <Tx x={270} y={40} t={['Volcanes', 'Sismos', 'Deslizamientos', 'Avenidas torrenciales', 'Inundaciones', 'Incendios forestales'][i]} s={17} c={ROJO} />
      <Tx x={270} y={62} t={['Nevado del Huila, Ruiz, Galeras', 'choque de placas tectónicas', 'laderas empinadas y lluviosas', 'crecientes súbitas con lodo y rocas', 'temporadas de lluvia y La Niña', 'temporada seca y El Niño'][i]} s={11} />
    </Lienzo>
  )
}

/* ── Semáforo del volcán ────────────────────────────────────────────── */

const SV = ['verde', 'amarillo', 'naranja', 'rojo']
const SV_C = ['#3aa05a', '#e8c23a', '#e88a2a', '#d23a2a']
export function EscenaSemaforoVolcan({ fase }: { fase: string }) {
  const i = idx(SV, fase)
  return (
    <Lienzo etiqueta={`Semáforo del volcán: ${fase}`} fondo={['#dceaf2', '#e6e6dc', '#ead9c6', '#d9bfb0'][i]}>
      <path d="M20 270 L130 110 L150 104 L170 110 L280 270 Z" fill="#8f8577" />
      <path d="M130 110 L150 104 L170 110 L162 126 L138 126 Z" fill="#fff" />
      <rect x="0" y="265" width="400" height="35" fill="#8fbf6a" />
      {/* actividad creciente */}
      {[0, 1, 2, 3].map((k) => <circle key={k} cx={150 + (k % 2 ? 10 : -8)} cy={92 - k * 20} r={8 + k * 6} fill="#8a8a8a" style={{ transition: 'opacity 1s', opacity: k <= i ? 0.75 : 0 }}><animate attributeName="cy" values={`${92 - k * 20};${80 - k * 20};${92 - k * 20}`} dur="3s" repeatCount="indefinite" /></circle>)}
      <G si={i === 3}><path d="M146 106 Q120 160 100 260 L112 260 Q130 170 150 112 Z M154 106 Q180 150 200 260 L188 260 Q172 170 152 112 Z" fill="#e8502a" /><circle cx="150" cy="96" r="10" fill="#f6a030" /></G>
      <G si={i >= 2}><path d="M60 280 h20 M100 284 h14" stroke="#b5a68a" strokeWidth="3" /><Tx x={150} y={290} t="ceniza" s={10} c="#5a4a3a" /></G>
      {/* sismógrafo */}
      <rect x="20" y="20" width="110" height="40" rx="4" fill="#fff" stroke={TINTA} />
      <path d={`M24 40 ${Array.from({ length: 21 }, (_, k) => `L${24 + k * 5} ${40 + (k % 2 ? -1 : 1) * [2, 6, 11, 16][i]}`).join(' ')}`} stroke={ROJO} strokeWidth="1.5" fill="none" style={{ transition: 'd 1s' }} />
      <Tx x={75} y={74} t="sismos bajo el volcán" s={9} peso={700} />
      {/* semáforo */}
      <rect x="310" y="40" width="60" height="200" rx="12" fill="#333" />
      {SV_C.map((c, k) => <circle key={k} cx="340" cy={70 + k * 46} r="18" fill={c} style={{ transition: 'opacity 0.6s', opacity: k === i ? 1 : 0.2 }} />)}
      <Tx x={340} y={262} t={['Verde', 'Amarillo', 'Naranja', 'Rojo'][i]} s={15} c={SV_C[i]} />
      <Tx x={200} y={290} t={['activo pero estable', 'cambios en su actividad', 'probable erupción en días o semanas', 'erupción inminente o en curso'][i]} s={12} />
    </Lienzo>
  )
}

/* ── Antes, durante y después ───────────────────────────────────────── */

const ADD = ['antes', 'durante', 'despues']
export function EscenaAntesDuranteDespues({ fase }: { fase: string }) {
  const i = idx(ADD, fase)
  return (
    <Lienzo etiqueta={`Gestión del riesgo: ${fase}`} fondo={i === 1 ? '#aeb9c2' : '#dceaf2'}>
      {i === 1 && <><Nube x={120} y={50} k={1.5} c="#6f7a85" /><Nube x={280} y={45} k={1.3} c="#7a8590" /><Lluvia x0={60} x1={360} y0={70} y1={240} n={18} /></>}
      {/* loma segura a la derecha */}
      <path d="M230 230 Q300 120 400 110 V300 H230 Z" fill="#7aa85a" />
      <rect x="0" y="230" width="400" height="70" fill="#8fbf6a" />
      {/* quebrada que crece */}
      <rect x="0" y={[262, 222, 255][i]} width="230" height={[16, 78, 45][i]} fill={i === 2 ? '#8a6a45' : '#5f9fd6'} style={{ transition: suave }} />
      <Casa x={110} y={232} k={1.5} c={i === 2 ? '#c9b38a' : '#e8d3a8'} />
      <G si={i === 2}><path d="M88 196 l40 30 M128 196 l-40 30" stroke={ROJO} strokeWidth="4" /><Tx x={110} y={180} t="no volver a casas dañadas" s={10} c={ROJO} /></G>
      {/* familia */}
      <g style={{ transition: 'transform 1.3s cubic-bezier(.45,.05,.25,1)', transform: i === 1 ? 'translate(165px, -95px)' : i === 2 ? 'translate(120px, 0px)' : 'translate(0px, 0px)' }}>
        <Persona x={150} y={230} k={1.1} /><Persona x={166} y={230} k={0.8} c="#e07a5f" /><Persona x={180} y={230} k={1} c="#4f8a3c" />
        <G si={i === 0}><rect x="140" y="207" width="9" height="12" rx="2" fill="#c8781e" /><Tx x={165} y={176} t="mochila lista" s={10} c="#7a4a00" /></G>
        <G si={i === 2}><rect x="184" y="206" width="12" height="8" rx="2" fill="#555" /><line x1="194" y1="206" x2="198" y2="198" stroke="#555" strokeWidth="1.5" /><Tx x={170} y={176} t="radio: informarse" s={10} c="#1f4f7a" /></G>
      </g>
      <G si={i === 0}><rect x="30" y="80" width="80" height="58" fill="#fff" stroke={TINTA} /><Tx x={70} y={98} t="Plan familiar" s={10} /><path d="M40 110 h30 M40 120 h50 M40 130 h40" stroke="#999" strokeWidth="2" /><path d="M92 128 l8 -14 8 14" fill="none" stroke={VERDE} strokeWidth="2.5" /></G>
      <G si={i === 1}><Tx x={330} y={95} t="¡a lo alto!" s={13} c={VERDE} /><path d="M200 210 Q260 170 320 120" stroke={VERDE} strokeWidth="3" fill="none" strokeDasharray="6 5" markerEnd="" /></G>
      <Tx x={200} y={30} t={['ANTES', 'DURANTE', 'DESPUÉS'][i]} s={20} c={['#1f4f7a', ROJO, '#5a4a3a'][i]} />
      <Tx x={200} y={290} t={['plan familiar, ruta de evacuación y mochila', 'protegerse; si crece la quebrada, subir a lo alto', 'ayudar, informarse y no volver hasta que lo digan'][i]} s={12} />
    </Lienzo>
  )
}

/* ── Recursos renovables y no renovables ────────────────────────────── */

const RN = ['renovable', 'no-renovable']
export function EscenaRenovables({ fase }: { fase: string }) {
  const i = idx(RN, fase)
  return (
    <Lienzo etiqueta={`Recursos: ${fase}`} fondo="#eef3e8">
      <line x1="200" y1="20" x2="200" y2="280" stroke="#bbb" strokeWidth="2" strokeDasharray="5 5" />
      {/* bosque que se recupera */}
      <g style={{ transition: 'opacity 0.8s', opacity: i === 0 ? 1 : 0.35 }}>
        <rect x="0" y="220" width="200" height="80" fill="#8fbf6a" />
        <Arbol x={50} y={222} k={1.2} />
        <rect x="95" y="208" width="10" height="14" fill="#7a5a3a" />
        <g style={{ transformOrigin: '150px 222px', transition: 'transform 2.2s ease', transform: i === 0 ? 'scale(1)' : 'scale(0.2)' }}><Arbol x={150} y={222} k={1.2} /></g>
        <path d="M0 255 Q100 248 200 258 V275 Q100 268 0 273 Z" fill="#5f9fd6" />
        {[40, 120].map((x) => <path key={x} d={`M${x} 264 q8 -6 16 0 q-8 6 -16 0 l-6 -4 v8 z`} fill="#e0a030"><animateTransform attributeName="transform" type="translate" values="0 0;30 0;0 0" dur="4s" repeatCount="indefinite" /></path>)}
        <Tx x={100} y={40} t="RENOVABLES" s={15} c={VERDE} />
        <Tx x={100} y={60} t="agua, suelo, bosques, peces" s={11} />
        <Tx x={100} y={160} t="se recuperan con el tiempo…" s={11} c={VERDE} />
        <Tx x={100} y={176} t="si se usan con cuidado" s={11} c={VERDE} />
      </g>
      {/* petróleo que se agota */}
      <g style={{ transition: 'opacity 0.8s', opacity: i === 1 ? 1 : 0.35 }}>
        <rect x="200" y="200" width="200" height="100" fill="#b8a68a" />
        <ellipse cx="300" cy="262" rx="70" ry="22" fill="#2a2420" style={{ transition: 'transform 2.5s ease', transformOrigin: '300px 262px', transform: i === 1 ? 'scaleY(0.25)' : 'scaleY(1)' }} />
        <line x1="300" y1="200" x2="300" y2="262" stroke="#555" strokeWidth="4" />
        <g transform="translate(300 200)"><path d="M-20 0 L0 -70 L20 0" fill="none" stroke="#555" strokeWidth="4" /><line x1="-14" y1="-24" x2="14" y2="-24" stroke="#555" strokeWidth="3" /><line x1="-8" y1="-48" x2="8" y2="-48" stroke="#555" strokeWidth="3" /></g>
        <Tx x={300} y={40} t="NO RENOVABLES" s={15} c={ROJO} />
        <Tx x={300} y={60} t="petróleo, carbón, gas, oro" s={11} />
        <Tx x={300} y={160} t="tardaron millones de años:" s={11} c={ROJO} />
        <Tx x={300} y={176} t="lo que se usa no vuelve" s={11} c={ROJO} />
      </g>
    </Lienzo>
  )
}

/* ── Represas: Betania y El Quimbo ──────────────────────────────────── */

const RP = ['rio', 'presa', 'embalse', 'energia']
export function EscenaRepresa({ fase }: { fase: string }) {
  const i = idx(RP, fase)
  const agua = [250, 250, 160, 160][i]
  return (
    <Lienzo etiqueta={`Represa: ${fase}`} fondo="#e4eef4">
      {/* valle */}
      <path d="M0 120 L80 150 L150 250 L230 250 L230 300 H0 Z" fill="#c9b38a" />
      <Arbol x={40} y={160} k={0.8} c="#9a9a4a" /><Arbol x={95} y={200} k={0.8} c="#9a9a4a" /><Casa x={150} y={244} k={0.8} /><Casa x={190} y={246} k={0.7} c="#f0e2c0" />
      {/* agua del embalse que sube */}
      <rect x="0" y={agua} width="236" height={300 - agua} fill="#5f9fd6" opacity="0.88" style={{ transition: 'y 2s ease, height 2s ease' }} />
      <G si={i >= 2}><Tx x={115} y={190} t="tierras, bosque y casas bajo el agua" s={11} c="#fff" /></G>
      {/* presa */}
      <G si={i >= 1}><path d="M230 140 L262 140 L280 300 L230 300 Z" fill="#a8a39a" stroke={TINTA} strokeWidth="1.5" /></G>
      {/* río aguas abajo */}
      <path d="M262 270 Q330 262 400 272 V300 H262 Z" fill="#5f9fd6" />
      {/* pez que sube por el río */}
      <g style={{ transition: 'transform 1.6s ease', transform: i === 0 ? 'translate(-120px, 0)' : 'translate(0, 0)' }}><path d="M300 284 q9 -7 18 0 q-9 7 -18 0 l-7 -5 v10 z" fill="#c9a43a" /></g>
      <G si={i >= 1}><Tx x={325} y={258} t="el bocachico no puede subir" s={10} c={ROJO} /></G>
      {/* turbina y línea eléctrica */}
      <G si={i === 3}>
        <path d="M236 200 Q260 240 270 280" stroke="#2f7fc1" strokeWidth="5" fill="none" strokeDasharray="8 6"><animate attributeName="stroke-dashoffset" from="0" to="-28" dur="0.8s" repeatCount="indefinite" /></path>
        <g transform="translate(262 252)"><circle r="12" fill="#ddd" stroke={TINTA} strokeWidth="1.5" /><g><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="1s" repeatCount="indefinite" />{[0, 90, 180, 270].map((a) => <rect key={a} x="-2" y="-11" width="4" height="10" fill="#555" transform={`rotate(${a})`} />)}</g></g>
        <path d="M262 240 L300 150 L350 120 L390 110" stroke="#555" strokeWidth="2" fill="none" />
        {[300, 350].map((x, k) => <path key={x} d={`M${x} ${[150, 120][k]} l-8 30 h16 z`} fill="none" stroke="#555" strokeWidth="2" />)}
        <g transform="translate(370 92)"><rect x="-14" y="-12" width="28" height="22" fill="#f6e7a0" stroke={TINTA} /><circle cy="-2" r="5" fill="#f6c445"><animate attributeName="opacity" values="0.4;1;0.4" dur="1s" repeatCount="indefinite" /></circle></g>
        <Tx x={265} y={70} t="el agua mueve la turbina → electricidad" s={11} c="#1f4f7a" />
      </G>
      <Tx x={200} y={28} t={['Antes: el río corre libre por el valle', 'Se construye la presa', 'El agua sube y forma el embalse', 'La caída del agua produce electricidad'][i]} s={14} />
    </Lienzo>
  )
}

/* ── Huella ecológica ───────────────────────────────────────────────── */

const HE = ['un-planeta', 'humanidad', 'bajar']
export function EscenaHuellaEcologica({ fase }: { fase: string }) {
  const i = idx(HE, fase)
  const k = [1, 1.7, 1.2][i]
  const Planeta = ({ x, y, r, rec = 1 }: { x: number; y: number; r: number; rec?: number }) => (
    <g>
      <defs><clipPath id={`he-${x}`}><circle cx={x} cy={y} r={r} /></clipPath></defs>
      <g clipPath={`url(#he-${x})`}>
        <circle cx={x} cy={y} r={r} fill="#5f9fd6" />
        <path d={`M${x - r * 0.6} ${y - r * 0.3} q${r * 0.3} ${-r * 0.4} ${r * 0.6} 0 q${r * 0.2} ${r * 0.5} ${-r * 0.2} ${r * 0.7} q${-r * 0.4} ${-r * 0.1} ${-r * 0.4} ${-r * 0.7} z M${x + r * 0.2} ${y + r * 0.1} q${r * 0.4} ${-r * 0.2} ${r * 0.5} ${r * 0.3} q${-r * 0.2} ${r * 0.3} ${-r * 0.5} ${r * 0.2} z`} fill="#6a9a4a" />
        <rect x={x - r + 2 * r * rec} y={y - r} width={2 * r} height={2 * r} fill="#d8e4ea" style={{ transition: 'x 1.4s ease' }} />
      </g>
      <circle cx={x} cy={y} r={r} fill="none" stroke="#9aa" strokeDasharray="4 4" />
    </g>
  )
  return (
    <Lienzo etiqueta={`Huella ecológica: ${fase}`} fondo="#10243a">
      {Array.from({ length: 30 }, (_, s) => <circle key={s} cx={(s * 137) % 400} cy={(s * 71) % 300} r="1.2" fill="#fff" opacity="0.6" />)}
      <Planeta x={120} y={150} r={70} />
      <g style={{ transition: 'opacity 1s', opacity: k > 1 ? 1 : 0 }}><Planeta x={280} y={150} r={70} rec={k - 1} /></g>
      {/* huella */}
      <g style={{ transition: 'transform 1.4s cubic-bezier(.45,.05,.25,1)', transform: `translate(200px, 250px) scale(${k})` }}>
        <ellipse cx="0" cy="0" rx="16" ry="24" fill="#f6d55c" opacity="0.9" />
        {[[-14, -30], [-5, -35], [5, -35], [14, -30]].map(([x, y], n) => <circle key={n} cx={x} cy={y} r="4.5" fill="#f6d55c" />)}
      </g>
      <text x="200" y="34" textAnchor="middle" fontSize="16" fontWeight="800" fill="#fff">{['La Tierra renueva cada año lo que da', '≈ 1,7 planetas: lo que consume la humanidad', 'Menos carne, sin desperdicio, moverse limpio'][i]}</text>
      <text x="200" y="56" textAnchor="middle" fontSize="12" fill="#cfe0ea">{['bosques, peces, cultivos, y absorbe el CO₂', 'gastamos más rápido de lo que se repone', '…y la huella se achica'][i]}</text>
    </Lienzo>
  )
}

/* ── Las R ──────────────────────────────────────────────────────────── */

const LR = ['rechazar', 'reducir', 'reutilizar', 'reparar', 'reciclar']
const LR_C = ['#2e7d5a', '#4f9a5a', '#7ab04a', '#c8a43a', '#e08a3a']
export function EscenaLasR({ fase }: { fase: string }) {
  const i = idx(LR, fase)
  const dib: ReactNode[] = [
    <g key="0"><path d="M-14 -16 h28 l-4 30 h-20 z M-8 -16 q8 -12 16 0" fill="#e6f0f7" stroke="#6a8a9a" strokeWidth="1.5" /><path d="M-30 -30 L30 30" stroke={ROJO} strokeWidth="5" /><circle r="32" fill="none" stroke={ROJO} strokeWidth="5" /></g>,
    <g key="1">{[0, 1, 2].map((k) => <rect key={k} x={-28 + k * 20} y={-10 - k * 6} width="18" height={20 + k * 6} fill="#d9b48a" stroke="#8a6a45" style={{ transition: 'opacity 0.8s', opacity: k === 0 ? 1 : 0.2 }} />)}<Tx x={0} y={34} t="un empaque, no tres" s={10} /></g>,
    <g key="2"><rect x="-10" y="-8" width="20" height="30" rx="4" fill="#cfe6f3" stroke="#5a7a8a" /><path d="M0 -8 q-12 -20 -4 -30 M0 -8 q12 -16 8 -28" stroke={VERDE} strokeWidth="3" fill="none" /><ellipse cx="-6" cy="-36" rx="6" ry="4" fill={VERDE} /><ellipse cx="8" cy="-34" rx="6" ry="4" fill={VERDE} /><Tx x={0} y={40} t="la botella ahora es matera" s={10} /></g>,
    <g key="3"><path d="M-22 0 h44 M-18 0 v28 M18 0 v28 M-18 0 v-30 h36 v30" stroke="#8a6a45" strokeWidth="5" fill="none" /><g transform="translate(22 20) rotate(-40)"><rect x="-3" y="-20" width="6" height="22" fill="#777" /><circle cy="-22" r="7" fill="none" stroke="#777" strokeWidth="4" /></g><Tx x={0} y={44} t="arreglar en vez de botar" s={10} /></g>,
    <g key="4"><rect x="-18" y="-22" width="36" height="44" rx="4" fill="#3a7fc1" /><path d="M-8 -6 l8 -10 8 10 M0 -16 v0 M-10 6 l-4 8 h12 M10 6 l4 8 h-12" stroke="#fff" strokeWidth="3" fill="none" /><Tx x={0} y={40} t="material para algo nuevo" s={10} /></g>,
  ]
  return (
    <Lienzo etiqueta={`Las R: ${fase}`} fondo="#f4f1ea">
      {LR.map((n, k) => {
        const w = 220 - k * 36
        return (
          <g key={n} style={{ transition: 'opacity 0.6s', opacity: k === i ? 1 : 0.4 }}>
            <path d={`M${130 - w / 2} ${40 + k * 48} h${w} l-18 44 h${-(w - 36)} z`} fill={LR_C[k]} stroke={k === i ? TINTA : 'none'} strokeWidth="2.5" />
            <text x="130" y={68 + k * 48} textAnchor="middle" fontSize="14" fontWeight="800" fill="#fff">{['Rechazar', 'Reducir', 'Reutilizar', 'Reparar', 'Reciclar'][k]}</text>
          </g>
        )
      })}
      <Tx x={130} y={26} t="más importante ↓ menos importante" s={10} peso={700} />
      <g transform="translate(320 140)">{dib[i]}</g>
      <Tx x={312} y={230} t={['No aceptar lo innecesario', 'Consumir menos', 'Darle otro uso', 'Alargar la vida de las cosas', 'La última opción'][i]} s={12} c={LR_C[i]} />
    </Lienzo>
  )
}

/* ── Economía lineal y circular ─────────────────────────────────────── */

const EC = ['lineal', 'circular']
export function EscenaEconomiaCircular({ fase }: { fase: string }) {
  const i = idx(EC, fase)
  const lin = [[50, 150], [140, 150], [230, 150], [320, 150]]
  const cir = [[200, 60], [300, 150], [200, 240], [100, 150]]
  const P = i === 0 ? lin : cir
  const nombres = i === 0 ? ['Extraer', 'Fabricar', 'Usar', 'Botar'] : ['Diseñar para durar', 'Usar y compartir', 'Reparar', 'Recuperar materiales']
  const camino = i === 0 ? 'M50 150 H350' : 'M200 60 A90 90 0 1 1 199.9 60'
  return (
    <Lienzo etiqueta={`Economía ${fase}`} fondo="#eef3e8">
      <circle cx="200" cy="150" r="90" fill="none" stroke={VERDE} strokeWidth="6" style={{ transition: 'opacity 1s', opacity: i === 1 ? 0.5 : 0 }} />
      <line x1="40" y1="150" x2="350" y2="150" stroke="#888" strokeWidth="6" style={{ transition: 'opacity 1s', opacity: i === 0 ? 0.6 : 0 }} />
      <G si={i === 0}><g transform="translate(360 190)"><path d="M-30 30 Q0 -10 30 30 Z" fill="#8a7a6a" />{[[-12, 18], [4, 10], [14, 22]].map(([x, y], k) => <rect key={k} x={x} y={y} width="10" height="7" fill={['#c83a3a', '#5f9fd6', '#e8c840'][k]} transform={`rotate(${k * 30} ${x} ${y})`} />)}</g><Tx x={360} y={245} t="basurero" s={11} c={ROJO} /></G>
      {nombres.map((n, k) => (
        <g key={k} style={{ transition: 'transform 1.3s cubic-bezier(.45,.05,.25,1)', transform: `translate(${P[k][0]}px, ${P[k][1]}px)` }}>
          <circle r="26" fill="#fff" stroke={i === 0 ? '#888' : VERDE} strokeWidth="3" />
          <text y="5" textAnchor="middle" fontSize="16" fontWeight="800" fill={TINTA}>{k + 1}</text>
          <Tx x={0} y={46} t={n} s={11} />
        </g>
      ))}
      <circle r="7" fill="#e0a030"><animateMotion key={fase} dur={i === 0 ? '3s' : '5s'} repeatCount="indefinite" path={camino} /></circle>
      <Tx x={200} y={26} t={i === 0 ? 'Lineal: todo termina en la basura' : 'Circular: los materiales vuelven a empezar'} s={14} c={i === 0 ? ROJO : VERDE} />
    </Lienzo>
  )
}

/* ── Conservar el suelo: surcos y curvas de nivel ───────────────────── */

const CS = ['pendiente', 'curvas', 'practicas']
export function EscenaConservarSuelo({ fase }: { fase: string }) {
  const i = idx(CS, fase)
  return (
    <Lienzo etiqueta={`Conservar el suelo: ${fase}`} fondo="#e4eef4">
      <Lluvia x0={40} x1={360} y0={10} y1={60} n={14} />
      <path d="M0 60 L400 60 L400 250 L0 250 Z" fill={i === 0 ? '#8a6a45' : '#6f5a3a'} style={{ transition: 'fill 1s' }} />
      {/* surcos a favor de la pendiente */}
      <G si={i === 0}>
        {[40, 90, 140, 190, 240, 290, 340].map((x) => <g key={x}><line x1={x} y1="64" x2={x} y2="248" stroke="#5a3a20" strokeWidth="5" /><line x1={x} y1="64" x2={x} y2="248" stroke="#9a7a4a" strokeWidth="2.5" strokeDasharray="8 10"><animate attributeName="stroke-dashoffset" from="0" to="-36" dur="0.7s" repeatCount="indefinite" /></line></g>)}
        <Tx x={200} y={150} t="el agua baja por los surcos y arrastra el suelo" s={12} c="#fff" />
      </G>
      {/* curvas de nivel */}
      <G si={i >= 1}>
        {[90, 130, 170, 210].map((y) => <g key={y}><path d={`M0 ${y} Q100 ${y - 10} 200 ${y} T400 ${y}`} stroke="#4f7a3a" strokeWidth="9" fill="none" /><path d={`M0 ${y - 7} Q100 ${y - 17} 200 ${y - 7} T400 ${y - 7}`} stroke="#5f9fd6" strokeWidth="3" fill="none" opacity="0.8" /></g>)}
        <Tx x={200} y={75} t="cada surco atraviesa la ladera y frena el agua" s={12} c="#fff" />
      </G>
      <G si={i === 2}>
        <Arbol x={60} y={128} k={0.6} /><Arbol x={330} y={168} k={0.6} />
        {[110, 150, 190, 230, 270].map((x) => <g key={x}><circle cx={x} cy="205" r="6" fill="#3f6f2f" /><circle cx={x} cy="198" r="3" fill="#c83a3a" /></g>)}
        <Tx x={200} y={238} t="barreras vivas, café con sombrío, abonos orgánicos" s={11} c="#fff" />
      </G>
      {/* río abajo */}
      <rect x="0" y="250" width="400" height="50" fill={i === 0 ? '#9a7a4a' : '#5f9fd6'} style={{ transition: 'fill 1.4s' }} />
      <Tx x={200} y={282} t={i === 0 ? 'el río baja color chocolate' : 'el agua se infiltra; el río baja claro'} s={12} c="#fff" />
    </Lienzo>
  )
}

/* ── Desarrollo sostenible: un banco de tres patas ──────────────────── */

const DS = ['banco', 'ambiental', 'social', 'economica', 'falta']
export function EscenaTresPatas({ fase }: { fase: string }) {
  const i = idx(DS, fase)
  const cae = i === 4
  const pata = (k: number, x: number, c: string) => (
    <g style={{ transition: 'opacity 0.7s', opacity: cae && k === 0 ? 0 : i === 0 || i === 4 || i === k + 1 ? 1 : 0.35 }}>
      <path d={`M${x} 150 L${x + (x < 200 ? -20 : x > 200 ? 20 : 0)} 255`} stroke={c} strokeWidth="14" strokeLinecap="round" />
    </g>
  )
  return (
    <Lienzo etiqueta={`Desarrollo sostenible: ${fase}`} fondo="#f4f1ea">
      <rect x="0" y="262" width="400" height="38" fill="#d9cdb5" />
      <g style={{ transition: 'transform 1.2s cubic-bezier(.45,.05,.25,1)', transformOrigin: '290px 255px', transform: cae ? 'rotate(-16deg)' : 'rotate(0deg)' }}>
        {pata(0, 130, VERDE)}
        {pata(1, 200, '#3f6fb8')}
        {pata(2, 270, '#c8781e')}
        <ellipse cx="200" cy="146" rx="100" ry="20" fill="#a8743a" stroke={TINTA} strokeWidth="2" />
      </g>
      {[[104, VERDE, 'Ambiental'], [200, '#3f6fb8', 'Social'], [296, '#c8781e', 'Económica']].map(([x, c, n], k) => <g key={k} style={{ transition: 'opacity 0.7s', opacity: cae && k === 0 ? 0 : 1 }}><Tx x={x as number} y={285} t={n as string} s={12} c={c as string} /></g>)}
      <g transform="translate(200 70)">
        <G si={i === 1}><Arbol x={-30} y={30} k={0.7} /><path d="M10 20 q10 -8 20 0 q-10 8 -20 0 l-6 -4 v8z" fill="#5f9fd6" /></G>
        <G si={i === 2}><Persona x={-20} y={30} /><Persona x={0} y={30} c="#e07a5f" /><Persona x={20} y={30} c={VERDE} /></G>
        <G si={i === 3}><circle cx="-12" cy="14" r="12" fill="#e8c23a" stroke="#a8842a" strokeWidth="2" /><circle cx="10" cy="20" r="12" fill="#e8c23a" stroke="#a8842a" strokeWidth="2" /><text x="-12" y="19" textAnchor="middle" fontSize="12" fontWeight="800" fill="#7a5a1a">$</text></G>
      </g>
      <Tx x={200} y={30} t={['El desarrollo sostenible se apoya en tres patas', 'Ambiental: ecosistemas y recursos cuidados', 'Social: equidad, salud, educación y culturas', 'Económica: con qué vivir dignamente', 'Si falta una pata, el banco se cae'][i]} s={13} c={cae ? ROJO : TINTA} />
    </Lienzo>
  )
}
