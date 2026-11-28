import type { ReactNode } from 'react'
import { Lienzo, idx, Molecula, construir } from './Molecula.tsx'
import { G, Tx, Persona } from './EscenasAmbienteVivas.tsx'
// Escenas vivas de Química (la materia, el átomo) que reemplazan tarjetas con emojis (28 nov 2026).

const TINTA = '#3a3a3a'
const ROJO = '#c43c3c'
const AZUL = '#3f6fb8'
const VERDE = '#4f8a3c'

/** vaso de precipitados con líquido; el contenido va dentro */
function Vaso({ x, y, w = 90, h = 110, liquido = '#cfe6f3', nivel = 0.7, children }: { x: number; y: number; w?: number; h?: number; liquido?: string; nivel?: number; children?: ReactNode }) {
  return (
    <g>
      <rect x={x - w / 2 + 3} y={y - h * nivel} width={w - 6} height={h * nivel - 3} fill={liquido} style={{ transition: 'fill 1.2s ease' }} />
      {children}
      <path d={`M${x - w / 2} ${y - h} V${y} H${x + w / 2} V${y - h}`} fill="none" stroke={TINTA} strokeWidth="2.5" />
    </g>
  )
}

/* ── Mezclas homogéneas y heterogéneas ──────────────────────────────── */

const MZ = ['homogenea', 'heterogenea']
export function EscenaTiposMezcla({ fase }: { fase: string }) {
  const i = idx(MZ, fase)
  const homo = i === 0
  return (
    <Lienzo etiqueta={`Mezclas: ${fase}`} fondo="#f4f1ea">
      <rect x="0" y="240" width="400" height="60" fill="#d9cdb5" />
      {/* aguapanela: la panela se disuelve y el color queda parejo */}
      <g style={{ transition: 'opacity 0.8s', opacity: homo ? 1 : 0.35 }}>
        <Vaso x={110} y={240} liquido={homo ? '#d9a54a' : '#cfe6f3'}>
          <rect x="92" y={homo ? 238 : 200} width="36" height="22" rx="4" fill="#a8742a" style={{ transition: 'all 2s ease', opacity: homo ? 0 : 1, transform: homo ? 'scale(0.2)' : 'scale(1)', transformOrigin: '110px 220px' }} />
        </Vaso>
        <Tx x={110} y={268} t="aguapanela" s={12} />
        <Tx x={110} y={286} t="un solo aspecto" s={11} c={AZUL} />
      </g>
      {/* agua con aceite y arena: se ven las partes */}
      <g style={{ transition: 'opacity 0.8s', opacity: homo ? 0.35 : 1 }}>
        <Vaso x={290} y={240} liquido="#cfe6f3" nivel={0.55}>
          <rect x="248" y="166" width="84" height={homo ? 0 : 18} fill="#e8c23a" opacity="0.85" style={{ transition: 'height 1.6s ease' }} />
          {[[262, 232], [278, 234], [300, 233], [318, 232], [290, 230]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="4" fill="#9a7a4a" />)}
        </Vaso>
        <Tx x={290} y={268} t="agua, aceite y arena" s={12} />
        <Tx x={290} y={286} t="se ven las partes" s={11} c={ROJO} />
      </g>
      <Tx x={200} y={34} t={homo ? 'Homogénea: no se distinguen sus componentes' : 'Heterogénea: se distinguen a simple vista'} s={14} c={homo ? AZUL : ROJO} />
      <Tx x={200} y={56} t={homo ? 'aguapanela, aire, tinto, agua con sal' : 'sancocho, agua con aceite, granito'} s={11} />
    </Lienzo>
  )
}

/* ── Coloides y efecto Tyndall ──────────────────────────────────────── */

const TY = ['solucion', 'coloide', 'niebla']
export function EscenaTyndall({ fase }: { fase: string }) {
  const i = idx(TY, fase)
  return (
    <Lienzo etiqueta={`Efecto Tyndall: ${fase}`} fondo={i === 2 ? '#2a3440' : '#20262e'}>
      <G si={i < 2}>
        <rect x="20" y="140" width="50" height="24" rx="4" fill="#555" /><rect x="66" y="146" width="10" height="12" fill="#888" />
        {/* rayo antes del vaso */}
        <line x1="76" y1="152" x2="150" y2="152" stroke="#ff5050" strokeWidth="2" opacity="0.4" />
        <rect x="150" y="90" width="110" height="130" rx="4" fill={i === 0 ? 'rgba(160,200,240,0.25)' : 'rgba(250,250,245,0.85)'} stroke="#ccc" strokeWidth="2" style={{ transition: 'fill 1s' }} />
        <line x1="150" y1="152" x2="260" y2="152" stroke="#ff4040" strokeWidth={i === 1 ? 7 : 1} opacity={i === 1 ? 0.9 : 0.15} style={{ transition: 'all 1s' }} />
        {i === 1 && <line x1="150" y1="152" x2="260" y2="152" stroke="#ffb0b0" strokeWidth="14" opacity="0.35" />}
        <line x1="260" y1="152" x2="380" y2="152" stroke="#ff5050" strokeWidth="2" opacity="0.4" />
        <circle cx="380" cy="152" r="6" fill="#ff5050" />
        <text x="205" y="245" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">{i === 0 ? 'agua con sal' : 'agua con unas gotas de leche'}</text>
        <text x="200" y="40" textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff">{i === 0 ? 'Solución: el haz no se ve adentro' : 'Coloide: el haz se ve (efecto Tyndall)'}</text>
        <text x="200" y="62" textAnchor="middle" fontSize="11" fill="#cfd8e0">{i === 0 ? 'las partículas son tan pequeñas que no desvían la luz' : 'partículas que no se ven, pero dispersan la luz'}</text>
      </G>
      <G si={i === 2}>
        <rect x="0" y="230" width="400" height="70" fill="#3a3a3a" />
        <g transform="translate(70 215)"><rect x="-40" y="-26" width="80" height="26" rx="6" fill="#c83a3a" /><rect x="-26" y="-42" width="50" height="18" rx="5" fill="#a02a2a" /><circle cx="-24" cy="2" r="9" fill="#222" /><circle cx="24" cy="2" r="9" fill="#222" /></g>
        <path d="M110 200 L400 160 L400 250 Z" fill="#fff6c0" opacity="0.35" />
        {Array.from({ length: 30 }, (_, k) => <circle key={k} cx={(k * 97) % 400} cy={60 + ((k * 53) % 170)} r={14 + (k % 4) * 4} fill="#c8d0d8" opacity="0.06" />)}
        <text x="200" y="40" textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff">En la niebla se ven los rayos de las luces</text>
        <text x="200" y="62" textAnchor="middle" fontSize="11" fill="#cfd8e0">niebla, gelatina y mayonesa también son coloides</text>
      </G>
    </Lienzo>
  )
}

/* ── Propiedades específicas ────────────────────────────────────────── */

const PE = ['solubilidad', 'viscosidad', 'dureza', 'conductividad', 'maleabilidad', 'ductilidad']
export function EscenaPropiedades({ fase }: { fase: string }) {
  const i = idx(PE, fase)
  const cuadros: ReactNode[] = [
    <g key="s">
      <Vaso x={200} y={230} liquido="#cfe6f3">
        {Array.from({ length: 14 }, (_, k) => <rect key={k} x={170 + (k % 7) * 9} y={150} width="5" height="5" fill="#fff" stroke="#bbb"><animate attributeName="y" values="140;225" dur="2.4s" begin={`-${k * 0.17}s`} repeatCount="indefinite" /><animate attributeName="opacity" values="1;1;0" dur="2.4s" begin={`-${k * 0.17}s`} repeatCount="indefinite" /></rect>)}
      </Vaso>
      <Tx x={200} y={260} t="la sal se disuelve en el agua; la arena no" s={12} />
    </g>,
    <g key="v">
      {[[140, 'agua', '#9cc3e4', '0.7s'], [260, 'miel', '#d8902a', '3.2s']].map(([x, n, c, d]) => (
        <g key={n as string}>
          <path d={`M${(x as number) - 30} 80 h44 q10 0 16 -8`} stroke="#999" strokeWidth="6" fill="none" strokeLinecap="round" />
          <ellipse cx={x as number} cy="84" rx="16" ry="6" fill={c as string} />
          <circle cx={x as number} cy="95" r="6" fill={c as string}><animate attributeName="cy" values="92;220" dur={d as string} repeatCount="indefinite" /></circle>
          <ellipse cx={x as number} cy="230" rx="26" ry="6" fill={c as string} opacity="0.7" />
          <Tx x={x as number} y={256} t={n as string} s={13} />
        </g>
      ))}
      <Tx x={200} y={280} t="la miel fluye despacio: es más viscosa" s={12} />
    </g>,
    <g key="d">
      <rect x="120" y="150" width="160" height="70" fill="rgba(180,220,240,0.5)" stroke="#7aa0b0" strokeWidth="2" />
      <path d="M150 190 L250 172" stroke="#fff" strokeWidth="2" />
      <g><path d="M0 -14 L12 0 L0 18 L-12 0 Z" fill="#e8f4fb" stroke="#7aa0b0" strokeWidth="2" /><animateMotion dur="2s" repeatCount="indefinite" path="M150 186 L250 168" /></g>
      <Tx x={200} y={250} t="el diamante raya al vidrio y a todo lo demás" s={12} />
    </g>,
    <g key="c">
      <rect x="90" y="190" width="40" height="26" rx="3" fill="#333" /><text x="110" y="208" textAnchor="middle" fontSize="11" fill="#fff">+  −</text>
      <path d="M130 200 H250 V120 H200" stroke="#c8782e" strokeWidth="5" fill="none" />
      <path d="M90 200 H70 V120 H180" stroke="#c8782e" strokeWidth="5" fill="none" />
      <circle cx="190" cy="110" r="18" fill="#f6e070" stroke={TINTA} strokeWidth="2"><animate attributeName="fill" values="#f6e070;#fff7b0;#f6e070" dur="0.8s" repeatCount="indefinite" /></circle>
      {[0, 1, 2, 3].map((k) => <circle key={k} r="3" fill="#3f6fb8"><animateMotion dur="2s" begin={`-${k * 0.5}s`} repeatCount="indefinite" path="M130 200 H250 V120 H200" /></circle>)}
      <Tx x={190} y={250} t="el cobre conduce la electricidad" s={12} />
    </g>,
    <g key="m">
      <rect x="140" y="205" width="120" height="22" fill="#8a8a8a" />
      <rect x="170" y="180" width="60" height="26" fill="#c8ccd0" stroke="#888" style={{ transformOrigin: '200px 205px', animation: 'aplana-pe 2.4s ease-in-out infinite' }} />
      <g style={{ transformOrigin: '260px 120px', animation: 'martillo-pe 2.4s ease-in-out infinite' }}><rect x="190" y="110" width="80" height="10" fill="#8a5a2a" /><rect x="176" y="96" width="30" height="38" rx="3" fill="#555" /></g>
      <style>{'@keyframes martillo-pe { 0%,100% { transform: rotate(-30deg) } 45% { transform: rotate(14deg) } } @keyframes aplana-pe { 0%,40% { transform: scale(1,1) } 55%,90% { transform: scale(1.6,0.3) } }'}</style>
      <Tx x={200} y={256} t="el aluminio se aplana en láminas" s={12} />
    </g>,
    <g key="du">
      <rect x="90" y="140" width="40" height="40" fill="#c8782e" stroke="#8a4a1a" />
      <path d="M130 160 H330" stroke="#c8782e" strokeWidth="4" strokeDasharray="200" strokeDashoffset="200"><animate attributeName="stroke-dashoffset" values="200;0;0" dur="3s" repeatCount="indefinite" /></path>
      <rect x="160" y="140" width="14" height="40" fill="#888" /><Tx x={167} y={200} t="hilera" s={10} />
      <Tx x={200} y={240} t="el cobre se estira en hilos" s={12} />
    </g>,
  ]
  return (
    <Lienzo etiqueta={`Propiedades específicas: ${fase}`} fondo="#f4f1ea">
      {cuadros.map((c, k) => <G key={k} si={k === i}>{c}</G>)}
      <Tx x={200} y={36} t={['Solubilidad', 'Viscosidad', 'Dureza', 'Conductividad', 'Maleabilidad', 'Ductilidad'][i]} s={18} c={AZUL} />
      <Tx x={200} y={58} t="una propiedad que ayuda a identificar la sustancia" s={11} />
    </Lienzo>
  )
}

/* ── La química en la vida diaria ───────────────────────────────────── */

const VD = ['cocina', 'aseo', 'salud', 'cuerpo', 'objetos']
export function EscenaQuimicaCasa({ fase }: { fase: string }) {
  const i = idx(VD, fase)
  const lupa: [number, number][] = [[95, 190], [215, 190], [320, 120], [310, 210], [110, 105]]
  return (
    <Lienzo etiqueta={`Química en la vida diaria: ${fase}`} fondo="#dceaf2">
      <rect x="20" y="60" width="360" height="200" fill="#f4ead6" stroke={TINTA} strokeWidth="2" />
      <line x1="20" y1="150" x2="380" y2="150" stroke="#c9b896" strokeWidth="3" />
      <rect x="0" y="260" width="400" height="40" fill="#8fbf6a" />
      {/* cocina: arepa dorándose */}
      <g><rect x="55" y="215" width="80" height="45" fill="#777" /><ellipse cx="95" cy="210" rx="30" ry="7" fill="#333" /><ellipse cx="95" cy="206" rx="16" ry="5" fill={i === 0 ? '#c88a3a' : '#f0e0b0'} style={{ transition: 'fill 2.5s' }} />{i === 0 && [85, 95, 105].map((x) => <path key={x} d={`M${x} 196 q4 -8 0 -16`} stroke="#bbb" strokeWidth="2" fill="none"><animate attributeName="opacity" values="0;1;0" dur="1.3s" begin={`-${(x - 85) / 20}s`} repeatCount="indefinite" /></path>)}</g>
      {/* aseo: jabón con burbujas */}
      <g><rect x="185" y="215" width="60" height="14" rx="3" fill="#fff" stroke="#aaa" /><rect x="200" y="204" width="26" height="12" rx="4" fill="#f6a0c0" />{i === 1 && [0, 1, 2, 3].map((k) => <circle key={k} cx={205 + k * 6} cy="200" r={3 + (k % 2) * 2} fill="none" stroke="#8ac0e0"><animate attributeName="cy" values="200;160" dur="2s" begin={`-${k * 0.5}s`} repeatCount="indefinite" /></circle>)}</g>
      {/* salud: botiquín */}
      <g><rect x="295" y="95" width="50" height="40" rx="4" fill="#fff" stroke="#aaa" /><path d="M320 103 v24 M308 115 h24" stroke={ROJO} strokeWidth="6" /></g>
      {/* cuerpo: persona que respira */}
      <g><Persona x={310} y={258} k={1.5} c="#7a9a5a" />{i === 3 && <circle cx="330" cy="212" r="4" fill="#cfe6f3"><animate attributeName="cx" values="322;345" dur="1.6s" repeatCount="indefinite" /><animate attributeName="opacity" values="1;0" dur="1.6s" repeatCount="indefinite" /></circle>}</g>
      {/* objetos: celular y batería */}
      <g><rect x="80" y="80" width="26" height="48" rx="4" fill="#333" /><rect x="84" y="86" width="18" height="34" fill="#5f9fd6" /><rect x="120" y="96" width="14" height="30" rx="2" fill="#c8a43a" /><rect x="124" y="92" width="6" height="4" fill="#888" /></g>
      <circle r="48" fill="none" stroke="#f0a030" strokeWidth="4" strokeDasharray="8 6" style={{ transition: 'transform 1s cubic-bezier(.45,.05,.25,1)', transform: `translate(${lupa[i][0]}px, ${lupa[i][1]}px)` }} />
      <Tx x={200} y={30} t={['Cocina: freír, hornear, fermentar, cuajar', 'Aseo: jabón, champú, blanqueador', 'Salud: medicamentos y vacunas', 'Tu cuerpo: digestión y respiración', 'Objetos: plásticos, metales y baterías'][i]} s={14} />
      <Tx x={200} y={285} t={['la arepa se dora: se forman sustancias nuevas', 'el jabón atrapa la grasa', 'moléculas diseñadas para curar', 'cada respiración es una reacción química', 'materiales hechos por la química'][i]} s={12} />
    </Lienzo>
  )
}

/* ── Pictogramas de peligro ─────────────────────────────────────────── */

function Rombo({ x, y, id, s = 1 }: { x: number; y: number; id: string; s?: number }) {
  const sim: Record<string, ReactNode> = {
    inflamable: <path d="M0 -14 C-8 -2 -10 6 -6 12 C-12 10 -12 4 -11 0 C-16 8 -14 18 0 19 C14 18 16 8 9 0 C9 4 8 8 5 10 C8 2 6 -6 0 -14 Z" fill="#111" />,
    toxico: <g><circle cy="-4" r="9" fill="#111" /><rect x="-5" y="2" width="10" height="7" fill="#111" /><circle cx="-3.5" cy="-5" r="2.5" fill="#fff" /><circle cx="3.5" cy="-5" r="2.5" fill="#fff" /><path d="M-12 10 L12 20 M12 10 L-12 20" stroke="#111" strokeWidth="3" /></g>,
    corrosivo: <g fill="#111"><rect x="-14" y="-14" width="5" height="12" transform="rotate(-30 -12 -8)" /><rect x="9" y="-14" width="5" height="12" transform="rotate(30 12 -8)" /><path d="M-18 10 h14 v5 h-14z M4 8 q6 -2 14 2 v6 h-14z" /></g>,
    explosivo: <g><circle cy="4" r="7" fill="#111" />{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <line key={a} x1="0" y1="4" x2={Math.cos((a * Math.PI) / 180) * 16} y2={4 + Math.sin((a * Math.PI) / 180) * 16} stroke="#111" strokeWidth="2.5" />)}</g>,
    ambiente: <g stroke="#111" strokeWidth="2" fill="none"><path d="M-10 14 V-10 M-10 -2 l-6 -6 M-10 2 l6 -6" /><ellipse cx="6" cy="12" rx="7" ry="4" fill="#111" /><path d="M13 12 l5 -4 v8z" fill="#111" /></g>,
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 -34 L34 0 L0 34 L-34 0 Z" fill="#fff" stroke="#d31f1f" strokeWidth="5" strokeLinejoin="round" />
      {sim[id]}
    </g>
  )
}
const PG = ['inflamable', 'toxico', 'corrosivo', 'explosivo', 'ambiente']
export function EscenaPictogramas({ fase }: { fase: string }) {
  const i = idx(PG, fase)
  const escenas: ReactNode[] = [
    <g key="0"><path d="M260 230 l-10 -40 h20 z" fill="#888" /><path d="M260 186 q-10 -20 0 -40 q10 20 0 40z" fill="#4a7ad8"><animate attributeName="d" values="M260 186 q-10 -20 0 -40 q10 20 0 40z;M260 186 q-12 -24 0 -46 q12 24 0 46z;M260 186 q-10 -20 0 -40 q10 20 0 40z" dur="0.7s" repeatCount="indefinite" /></path><Tx x={260} y={260} t="lejos del fuego" s={12} c={ROJO} /></g>,
    <g key="1"><Persona x={260} y={240} k={1.6} /><path d="M250 160 l20 20 M270 160 l-20 20" stroke={ROJO} strokeWidth="4" /><Tx x={260} y={262} t="puede envenenar en poca cantidad" s={11} c={ROJO} /></g>,
    <g key="2"><rect x="225" y="200" width="70" height="16" fill="#9aa0a6" />{[240, 260, 280].map((x, k) => <g key={x}><circle cx={x} cy="150" r="4" fill="#8ab04a"><animate attributeName="cy" values="140;198" dur="1.2s" begin={`-${k * 0.4}s`} repeatCount="indefinite" /></circle><ellipse cx={x} cy="202" rx="7" ry="3" fill="#5a5a40" /></g>)}<Tx x={260} y={250} t="quema la piel y daña metales" s={11} c={ROJO} /></g>,
    <g key="3">{Array.from({ length: 10 }, (_, k) => <line key={k} x1="260" y1="190" x2={260 + Math.cos(k * 0.63) * 50} y2={190 + Math.sin(k * 0.63) * 50} stroke="#f0a030" strokeWidth="4"><animate attributeName="opacity" values="0;1;0" dur="1s" repeatCount="indefinite" /></line>)}<circle cx="260" cy="190" r="16" fill="#f6d55c" /><Tx x={260} y={262} t="puede estallar con golpes o calor" s={11} c={ROJO} /></g>,
    <g key="4"><path d="M200 230 Q260 215 330 232 V250 H200 Z" fill="#5f9fd6" /><g transform="translate(265 222) rotate(180)"><path d="M0 0 q9 -7 18 0 q-9 7 -18 0 l-7 -5 v10 z" fill="#9a9a9a" /></g><Tx x={265} y={270} t="daña a los seres del agua" s={11} c={ROJO} /></g>,
  ]
  return (
    <Lienzo etiqueta={`Pictogramas: ${fase}`} fondo="#f4f1ea">
      {/* frasco con etiqueta */}
      <rect x="60" y="80" width="90" height="150" rx="10" fill="#e6eef2" stroke={TINTA} strokeWidth="2" />
      <rect x="85" y="58" width="40" height="24" fill="#8a6a45" />
      <rect x="68" y="120" width="74" height="90" fill="#fff" stroke="#bbb" />
      <g style={{ transition: 'opacity 0.4s' }}><Rombo key={fase} x={105} y={166} id={PG[i]} s={0.95} /></g>
      {escenas.map((e, k) => <G key={k} si={k === i}>{e}</G>)}
      <Tx x={200} y={34} t={['Inflamable', 'Tóxico', 'Corrosivo', 'Explosivo', 'Peligro para el ambiente'][i]} s={18} c={ROJO} />
      <Tx x={200} y={56} t="lee la etiqueta antes de abrir el frasco" s={11} />
    </Lienzo>
  )
}

/* ── Así se investiga ───────────────────────────────────────────────── */

const MC = ['pregunta', 'hipotesis', 'experimento', 'observacion', 'conclusion']
export function EscenaMetodo({ fase }: { fase: string }) {
  const i = idx(MC, fase)
  const P = MC.map((_, k) => { const a = -Math.PI / 2 + (k * 2 * Math.PI) / 5; return [200 + 100 * Math.cos(a), 160 + 100 * Math.sin(a)] })
  const dib: ReactNode[] = [
    <text key="0" y="9" textAnchor="middle" fontSize="28" fontWeight="900" fill={AZUL}>?</text>,
    <g key="1"><circle cy="-4" r="11" fill="#f6e070" stroke={TINTA} strokeWidth="1.5" /><rect x="-5" y="7" width="10" height="7" fill="#aaa" /></g>,
    <g key="2"><path d="M-6 -16 h12 v10 l10 20 h-32 l10 -20 z" fill="#cfe6f3" stroke={TINTA} strokeWidth="1.5" /><path d="M-12 8 h24 l4 6 h-32 z" fill="#8ac06a" /></g>,
    <g key="3"><circle cx="-4" cy="-4" r="10" fill="none" stroke={TINTA} strokeWidth="3" /><line x1="4" y1="4" x2="14" y2="14" stroke={TINTA} strokeWidth="4" /></g>,
    <g key="4"><rect x="-12" y="-14" width="24" height="28" fill="#fff" stroke={TINTA} strokeWidth="1.5" /><path d="M-7 -6 h14 M-7 0 h14 M-7 6 h9" stroke="#999" /></g>,
  ]
  return (
    <Lienzo etiqueta={`Método científico: ${fase}`} fondo="#f4f1ea">
      <circle cx="200" cy="160" r="100" fill="none" stroke="#d8cdb8" strokeWidth="6" />
      <circle r="7" fill="#e0a030"><animateMotion dur="6s" repeatCount="indefinite" path="M200 60 A100 100 0 1 1 199.9 60" /></circle>
      {P.map(([x, y], k) => (
        <g key={k} style={{ transition: 'opacity 0.6s, transform 0.6s', transformOrigin: `${x}px ${y}px`, opacity: k === i ? 1 : 0.45, transform: k === i ? 'scale(1.2)' : 'scale(1)' }}>
          <circle cx={x} cy={y} r="28" fill="#fff" stroke={k === i ? AZUL : '#bbb'} strokeWidth="3" />
          <g transform={`translate(${x} ${y})`}>{dib[k]}</g>
        </g>
      ))}
      <Tx x={200} y={156} t={['Pregunta', 'Hipótesis', 'Experimento', 'Observación y medida', 'Conclusión'][i]} s={15} c={AZUL} />
      <Tx x={200} y={174} t={['¿por qué se oxida el clavo?', 'una respuesta que se puede probar', 'cambiar una sola cosa a la vez', 'anotar lo que pasa, con números', '¿se cumplió la hipótesis?'][i]} s={11} />
      <Tx x={200} y={290} t="y la conclusión abre preguntas nuevas" s={11} c="#7a4a00" />
    </Lienzo>
  )
}

/* ── El beneficio del café ──────────────────────────────────────────── */

const BC = ['tanque', 'despulpado', 'zaranda', 'lavado', 'secado']
function Cereza({ x, y, c = '#c8282a', r = 6 }: { x: number; y: number; c?: string; r?: number }) {
  return <circle cx={x} cy={y} r={r} fill={c} stroke="#7a1a1a" strokeWidth="1" />
}
function Grano({ x, y }: { x: number; y: number }) {
  return <g transform={`translate(${x} ${y})`}><ellipse rx="5" ry="3.5" fill="#e0cfa0" stroke="#a08a5a" /><line x1="-4" y1="0" x2="4" y2="0" stroke="#a08a5a" /></g>
}
export function EscenaBeneficioCafe({ fase }: { fase: string }) {
  const i = idx(BC, fase)
  const cuadros: ReactNode[] = [
    <g key="t">
      <rect x="110" y="110" width="180" height="120" fill="#7fb5e0" opacity="0.8" /><path d="M110 100 V230 H290 V100" fill="none" stroke="#777" strokeWidth="5" />
      {[[130, 122], [160, 118], [250, 121], [275, 118]].map(([x, y], k) => <g key={k}><Cereza x={x} y={y} c="#8a6a3a" /><animateTransform attributeName="transform" type="translate" values="0 0;0 -3;0 0" dur="1.6s" begin={`-${k * 0.4}s`} repeatCount="indefinite" /></g>)}
      {Array.from({ length: 16 }, (_, k) => <Cereza key={k} x={124 + (k % 8) * 22} y={208 + Math.floor(k / 8) * 13} />)}
      <Tx x={200} y={90} t="las vanas flotan: son menos densas" s={12} c="#7a4a00" />
      <Tx x={200} y={256} t="las buenas se van al fondo" s={12} c={VERDE} />
    </g>,
    <g key="d">
      <path d="M120 70 h60 l-15 40 h-30 z" fill="#888" />
      {[0, 1, 2].map((k) => <circle key={k} cx="150" cy="80" r="6" fill="#c8282a"><animate attributeName="cy" values="70;118" dur="1.2s" begin={`-${k * 0.4}s`} repeatCount="indefinite" /></circle>)}
      <circle cx="150" cy="140" r="28" fill="#aaa" stroke={TINTA} strokeWidth="2" /><g style={{ transformOrigin: '150px 140px', animation: 'gira-bc 1.5s linear infinite' }}>{[0, 60, 120, 180, 240, 300].map((a) => <circle key={a} cx={150 + Math.cos((a * Math.PI) / 180) * 20} cy={140 + Math.sin((a * Math.PI) / 180) * 20} r="3" fill="#555" />)}</g><style>{'@keyframes gira-bc { to { transform: rotate(360deg) } }'}</style>
      <path d="M170 160 L260 210" stroke="#a03a2a" strokeWidth="14" strokeLinecap="round" opacity="0.6" /><Tx x={280} y={225} t="pulpa" s={12} c="#a03a2a" />
      <path d="M140 168 L110 230" stroke="#c8b890" strokeWidth="10" strokeLinecap="round" opacity="0.7" />
      {[0, 1].map((k) => <g key={k}><Grano x={0} y={0} /><animateMotion dur="1.4s" begin={`-${k * 0.7}s`} repeatCount="indefinite" path="M140 168 L110 230" /></g>)}
      <Tx x={100} y={256} t="grano con mucílago" s={12} c="#7a6a3a" />
    </g>,
    <g key="z">
      <g style={{ animation: 'zaranda-bc 0.35s ease-in-out infinite' }}>
        <rect x="100" y="120" width="200" height="12" fill="none" stroke="#777" strokeWidth="3" />
        {Array.from({ length: 19 }, (_, k) => <line key={k} x1={110 + k * 10} y1="120" x2={110 + k * 10} y2="132" stroke="#777" />)}
        {[150, 220, 260].map((x) => <Cereza key={x} x={x} y={112} c="#5a3a2a" r={8} />)}
      </g>
      {[0, 1, 2, 3].map((k) => <g key={k}><Grano x={0} y={0} /><animateMotion dur="1.2s" begin={`-${k * 0.3}s`} repeatCount="indefinite" path={`M${130 + k * 40} 135 L${130 + k * 40} 220`} /></g>)}
      <rect x="110" y="225" width="180" height="20" rx="4" fill="#d9c9a0" />
      <style>{'@keyframes zaranda-bc { 0%,100% { transform: translateX(-4px) } 50% { transform: translateX(4px) } }'}</style>
      <Tx x={200} y={90} t="lo grande se queda arriba" s={12} c="#7a4a00" /><Tx x={200} y={268} t="pasa el grano limpio: separación por tamaño" s={12} c={VERDE} />
    </g>,
    <g key="l">
      <path d="M60 140 L340 180 V210 L60 170 Z" fill="#7fb5e0" />
      <path d="M60 140 L340 180" stroke="#777" strokeWidth="3" /><path d="M60 170 L340 210" stroke="#777" strokeWidth="3" />
      {[0, 1, 2].map((k) => <g key={k}><Grano x={0} y={0} /><animateMotion dur="3s" begin={`-${k}s`} repeatCount="indefinite" path="M70 160 L330 198" /></g>)}
      {[0, 1].map((k) => <g key={k}><ellipse rx="5" ry="3" fill="#a89a6a" opacity="0.8" /><animateMotion dur="2.2s" begin={`-${k * 1.1}s`} repeatCount="indefinite" path="M80 146 L330 182 L360 160" /></g>)}
      <Tx x={200} y={110} t="el flote (lo liviano) se va con el agua" s={12} c="#7a4a00" /><Tx x={200} y={250} t="el grano limpio queda en el fondo del canal" s={12} c={VERDE} />
    </g>,
    <g key="s">
      <path d="M60 110 Q200 50 340 110" fill="none" stroke="#aaa" strokeWidth="4" /><path d="M60 110 V230 M340 110 V230" stroke="#aaa" strokeWidth="4" />
      <rect x="80" y="200" width="240" height="14" fill="#c8b890" />
      {Array.from({ length: 24 }, (_, k) => <Grano key={k} x={92 + (k % 12) * 19} y={196 + Math.floor(k / 12) * 6} />)}
      {[120, 200, 280].map((x, k) => <path key={x} d={`M${x} 185 q6 -10 0 -20 q-6 -10 0 -20`} stroke="#9ac0e0" strokeWidth="2" fill="none"><animate attributeName="opacity" values="0;1;0" dur="2s" begin={`-${k * 0.6}s`} repeatCount="indefinite" /></path>)}
      <g transform="translate(350 50)">{Array.from({ length: 8 }, (_, a) => <line key={a} x1="0" y1="-18" x2="0" y2="-25" stroke="#e8a530" strokeWidth="3" transform={`rotate(${a * 45})`} />)}<circle r="14" fill="#f6c445" /></g>
      <Tx x={200} y={250} t="el agua se evapora: queda el café pergamino seco" s={12} c={VERDE} />
    </g>,
  ]
  return (
    <Lienzo etiqueta={`Beneficio del café: ${fase}`} fondo="#eef0e6">
      {cuadros.map((c, k) => <G key={k} si={k === i}>{c}</G>)}
      <Tx x={200} y={34} t={['1. Tanque: densidad', '2. Despulpado', '3. Zaranda: tamaño', '4. Lavado: densidad', '5. Secado: evaporación'][i]} s={17} c={AZUL} />
    </Lienzo>
  )
}

/* ── Enlace covalente coordinado ────────────────────────────────────── */

const EC = ['amonio', 'hidronio', 'hemoglobina']
export function EscenaCoordinado({ fase }: { fase: string }) {
  const i = idx(EC, fase)
  const nh3 = construir([['N', 180, 160], ['H', 140, 190], ['H', 180, 205], ['H', 220, 190]], [[0, 1], [0, 2], [0, 3]], 'no')
  const h2o = construir([['O', 180, 165], ['H', 145, 190], ['H', 215, 190]], [[0, 1], [0, 2]], 'no')
  const mol = i === 0 ? nh3 : h2o
  return (
    <Lienzo etiqueta={`Enlace coordinado: ${fase}`} fondo="#f4f1ea">
      <G si={i < 2}>
        <Molecula mol={mol} s={1.5} />
        {/* par libre que se comparte */}
        <g><circle cx="174" cy="132" r="4" fill={AZUL} /><circle cx="186" cy="132" r="4" fill={AZUL} /></g>
        {/* H+ que llega */}
        <g style={{ transition: 'transform 1.6s cubic-bezier(.45,.05,.25,1)' }}>
          <g><circle cx="180" cy="100" r="12" fill="#fff" stroke={TINTA} strokeWidth="2" /><text x="180" y="105" textAnchor="middle" fontSize="12" fontWeight="800">H</text><text x="196" y="92" fontSize="13" fontWeight="800" fill={ROJO}>+</text><animateTransform attributeName="transform" type="translate" values="120 -40;0 0;0 0" dur="3s" repeatCount="indefinite" /></g>
        </g>
        <line x1="180" y1="112" x2="180" y2="140" stroke={AZUL} strokeWidth="3" strokeDasharray="4 3"><animate attributeName="opacity" values="0;0;1" dur="3s" repeatCount="indefinite" /></line>
        <Tx x={300} y={120} t={i === 0 ? 'NH₃ + H⁺ → NH₄⁺' : 'H₂O + H⁺ → H₃O⁺'} s={15} c={AZUL} />
        <Tx x={300} y={146} t={i === 0 ? 'el N pone los dos' : 'el O pone los dos'} s={12} />
        <Tx x={300} y={162} t="electrones del enlace" s={12} />
        <Tx x={300} y={190} t={i === 0 ? 'amonio' : 'hidronio'} s={14} c={ROJO} />
      </G>
      <G si={i === 2}>
        {/* hierro rodeado por 4 N (grupo hemo) y el O₂ */}
        <rect x="110" y="90" width="180" height="140" rx="20" fill="#f3d0d0" stroke="#c06060" strokeWidth="2" />
        {[[150, 120], [250, 120], [150, 200], [250, 200]].map(([x, y], k) => <g key={k}><line x1="200" y1="160" x2={x} y2={y} stroke={AZUL} strokeWidth="3" strokeDasharray="5 3" /><circle cx={x} cy={y} r="13" fill="#4a74c9" stroke={TINTA} /><text x={x} y={y + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">N</text></g>)}
        <circle cx="200" cy="160" r="18" fill="#b0603a" stroke={TINTA} strokeWidth="2" /><text x="200" y="165" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">Fe</text>
        <g><circle cx="200" cy="60" r="11" fill="#e2685c" stroke={TINTA} /><circle cx="222" cy="60" r="11" fill="#e2685c" stroke={TINTA} /><animateTransform attributeName="transform" type="translate" values="0 -20;0 20;0 20;0 -20" dur="4s" repeatCount="indefinite" /></g>
        <Tx x={200} y={262} t="el hierro de la hemoglobina se une con enlaces coordinados" s={11} />
        <Tx x={330} y={70} t="O₂" s={14} c={ROJO} />
      </G>
      <Tx x={200} y={32} t="Un solo átomo pone los dos electrones del enlace" s={14} />
    </Lienzo>
  )
}

/* ── Radiación: tiempo, distancia y blindaje ───────────────────────── */

const RD = ['tiempo', 'distancia', 'blindaje', 'trebol']
export function EscenaProteccionRadiacion({ fase }: { fase: string }) {
  const i = idx(RD, fase)
  const px = i === 1 ? 330 : 200
  const dosis = [0.45, 0.12, 0.08, 0.3][i]
  return (
    <Lienzo etiqueta={`Protección radiológica: ${fase}`} fondo="#f2f0e6">
      <rect x="0" y="250" width="400" height="50" fill="#d9cdb5" />
      {/* fuente */}
      <g transform="translate(70 220)"><rect x="-22" y="-30" width="44" height="40" rx="4" fill="#e8c23a" stroke={TINTA} strokeWidth="2" /><circle cy="-10" r="4" fill={TINTA} />{[0, 120, 240].map((a) => <path key={a} d="M0 -10 L-7 -24 A16 16 0 0 1 7 -24 Z" fill={TINTA} transform={`rotate(${a} 0 -10)`} />)}</g>
      {/* rayos */}
      {[0, 1, 2, 3, 4].map((k) => <line key={k} x1="95" y1={200 + (k - 2) * 8} x2={i === 2 ? 160 : 380} y2={200 + (k - 2) * (i === 1 ? 26 : 12)} stroke="#e0a030" strokeWidth="2" strokeDasharray="6 6"><animate attributeName="stroke-dashoffset" from="0" to="-24" dur="0.6s" repeatCount="indefinite" /></line>)}
      <G si={i === 2}><rect x="160" y="140" width="22" height="110" fill="#7a7a80" stroke={TINTA} /><Tx x={171} y={130} t="plomo" s={11} /></G>
      {/* persona */}
      <g style={{ transition: 'transform 1.4s cubic-bezier(.45,.05,.25,1)', transform: `translate(${px}px, 0px)` }}><Persona x={0} y={250} k={1.8} c="#3f6fb8" /></g>
      {/* reloj */}
      <G si={i === 0}><g transform="translate(320 90)"><circle r="24" fill="#fff" stroke={TINTA} strokeWidth="2" /><line y2="-16" stroke={TINTA} strokeWidth="3"><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="2s" repeatCount="indefinite" /></line></g></G>
      <G si={i === 3}><g transform="translate(300 100)"><circle r="40" fill="#e8c23a" stroke={TINTA} strokeWidth="2" /><circle r="7" fill={TINTA} />{[0, 120, 240].map((a) => <path key={a} d="M0 0 L-14 -32 A35 35 0 0 1 14 -32 Z" fill={TINTA} transform={`rotate(${a})`} />)}</g><Tx x={300} y={160} t="si lo ves: no toques y avisa" s={12} c={ROJO} /></G>
      {/* dosímetro */}
      <rect x="20" y="40" width="22" height="120" rx="4" fill="#fff" stroke={TINTA} />
      <rect x="22" y={158 - 116 * dosis} width="18" height={116 * dosis} fill={dosis > 0.3 ? ROJO : VERDE} style={{ transition: 'all 1.2s' }} />
      <Tx x={31} y={176} t="dosis" s={10} />
      <Tx x={220} y={34} t={['Tiempo: menos tiempo cerca de la fuente', 'Distancia: lejos, la dosis baja muy rápido', 'Blindaje: plomo, concreto o agua', 'El trébol avisa: hay radiación'][i]} s={13} c={AZUL} />
    </Lienzo>
  )
}

/* ── Familias de la tabla periódica ─────────────────────────────────── */

const FT = ['alcalinos', 'alcalinoterreos', 'halogenos', 'nobles', 'transicion', 'lantanidos', 'actinidos']
export function EscenaFamiliasTabla({ fase }: { fase: string }) {
  const i = idx(FT, fase)
  // grupo de cada columna (1–18) y filas 1–7
  const celdas: { c: number; f: number }[] = []
  for (let f = 1; f <= 7; f++) for (let c = 1; c <= 18; c++) {
    if (f === 1 && c > 1 && c < 18) continue
    if ((f === 2 || f === 3) && c > 2 && c < 13) continue
    celdas.push({ c, f })
  }
  const enFamilia = (c: number, f: number) => [c === 1 && f > 1, c === 2, c === 17, c === 18, c >= 3 && c <= 12, false, false][i]
  const color = ['#e8604a', '#f0a040', '#5aa05a', '#7a6ac8', '#4a90c8', '#c86aa0', '#a05a3a'][i]
  const cel = 19
  const ejemplo = [['Na', 1], ['Ca', 2], ['Cl', 7], ['Ne', 8], ['Fe', 0], ['Nd', 0], ['U', 0]][i] as [string, number]
  return (
    <Lienzo etiqueta={`Familias de la tabla: ${fase}`} fondo="#f4f1ea">
      <g transform="translate(29 40)">
        {celdas.map(({ c, f }) => <rect key={`${c}-${f}`} x={(c - 1) * cel} y={(f - 1) * cel} width={cel - 2} height={cel - 2} rx="2" fill={enFamilia(c, f) ? color : '#e2ddd2'} style={{ transition: 'fill 0.7s' }} />)}
        {/* lantánidos y actínidos abajo */}
        {[0, 1].map((r) => Array.from({ length: 14 }, (_, k) => <rect key={`${r}-${k}`} x={(k + 3) * cel} y={(7.4 + r) * cel} width={cel - 2} height={cel - 2} rx="2" fill={(i === 5 && r === 0) || (i === 6 && r === 1) ? color : '#e2ddd2'} style={{ transition: 'fill 0.7s' }} />))}
        {Array.from({ length: 18 }, (_, k) => <text key={k} x={k * cel + 8.5} y="-4" textAnchor="middle" fontSize="7" fill="#888">{k + 1}</text>)}
      </g>
      {/* átomo de ejemplo con sus electrones de valencia */}
      <g transform="translate(330 250)">
        <circle r="22" fill={color} /><text y="5" textAnchor="middle" fontSize="14" fontWeight="800" fill="#fff">{ejemplo[0]}</text>
        <circle r="34" fill="none" stroke="#bbb" strokeDasharray="3 3" />
        {Array.from({ length: ejemplo[1] }, (_, k) => <circle key={k} cx={34 * Math.cos((k * 2 * Math.PI) / 8 - Math.PI / 2)} cy={34 * Math.sin((k * 2 * Math.PI) / 8 - Math.PI / 2)} r="4" fill={AZUL} />)}
      </g>
      <Tx x={150} y={240} t={['Alcalinos (grupo 1)', 'Alcalinotérreos (grupo 2)', 'Halógenos (grupo 17)', 'Gases nobles (grupo 18)', 'Metales de transición', 'Lantánidos', 'Actínidos'][i]} s={15} c={color} />
      <Tx x={150} y={260} t={['1 e⁻ de valencia: muy reactivos', '2 e⁻: el calcio de huesos y cal', '7 e⁻: forman sales', 'capa llena: casi no reaccionan', 'hierro, cobre, oro, plata', 'imanes de parlantes y motores', 'uranio y plutonio: radiactivos'][i]} s={11} />
    </Lienzo>
  )
}

