import { Lienzo, idx } from './Molecula.tsx'
import { G, Tx, Persona } from './EscenasAmbienteVivas.tsx'
// Escenas vivas de Sistemas del cuerpo, genética y evolución que reemplazan tarjetas con emojis (28 nov 2026).

const TINTA = '#3a3a3a'
const ROJO = '#c43c3c'
const AZUL = '#3f6fb8'
const VERDE = '#4f8a3c'
const PIEL = '#e8b48a'

/** silueta humana de frente (alto ≈ 240, pies en y) */
function Silueta({ x, y, k = 1, c = PIEL, borde = '#b07a52' }: { x: number; y: number; k?: number; c?: string; borde?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} fill={c} stroke={borde} strokeWidth="2">
      <circle cx="0" cy="-215" r="22" />
      <path d="M-10 -194 h20 v10 h-20 z" />
      <path d="M-36 -184 Q0 -192 36 -184 L42 -110 L30 -100 L28 -60 L-28 -60 L-30 -100 L-42 -110 Z" />
      <path d="M-36 -182 L-54 -100 L-46 -96 L-30 -150 Z M36 -182 L54 -100 L46 -96 L30 -150 Z" />
      <path d="M-28 -62 L-24 0 H-6 L-2 -50 L2 -50 L6 0 H24 L28 -62 Z" />
    </g>
  )
}
function Microbio({ x, y, c = '#7a5aa0', k = 1 }: { x: number; y: number; c?: string; k?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${k})`}><ellipse rx="8" ry="5" fill={c} /><path d="M-8 0 q-5 -4 -9 1 M8 0 q5 4 9 -1" stroke={c} strokeWidth="1.5" fill="none" /></g>
}
function Defensor({ x, y, k = 1, c = '#f0f0f0' }: { x: number; y: number; k?: number; c?: string }) {
  return <g transform={`translate(${x} ${y}) scale(${k})`}><path d="M-12 -4 Q-14 -14 -4 -13 Q0 -18 6 -12 Q15 -12 12 -2 Q16 8 6 10 Q0 15 -6 10 Q-15 8 -12 -4 Z" fill={c} stroke="#8a8aa0" strokeWidth="1.5" /><circle cx="1" cy="-1" r="4" fill="#9a7ac0" /></g>
}

/* ── Leer la etiqueta ───────────────────────────────────────────────── */

function Sello({ x, y, t, on }: { x: number; y: number; t: string; on: boolean }) {
  const pts = Array.from({ length: 8 }, (_, k) => { const a = (Math.PI / 4) * k + Math.PI / 8; return `${x + 25 * Math.cos(a)},${y + 25 * Math.sin(a)}` }).join(' ')
  return (
    <g style={{ transition: 'opacity 0.6s, transform 0.6s', transformOrigin: `${x}px ${y}px`, opacity: on ? 1 : 0.35, transform: on ? 'scale(1.15)' : 'scale(1)' }}>
      <polygon points={pts} fill="#111" stroke="#fff" strokeWidth="2" />
      <text x={x} y={y - 6} textAnchor="middle" fontSize="6" fontWeight="800" fill="#fff">EXCESO EN</text>
      <text x={x} y={y + 5} textAnchor="middle" fontSize="7" fontWeight="800" fill="#fff">{t}</text>
      <text x={x} y={y + 14} textAnchor="middle" fontSize="3.6" fill="#fff">MINISTERIO DE SALUD</text>
    </g>
  )
}
const ET = ['frente', 'azucares', 'sodio', 'grasas', 'ingredientes']
export function EscenaEtiqueta({ fase }: { fase: string }) {
  const i = idx(ET, fase)
  const atras = i === 4
  return (
    <Lienzo etiqueta={`Etiqueta de alimentos: ${fase}`} fondo="#f4f1ea">
      {/* paquete que se voltea */}
      <g style={{ transition: 'transform 0.9s ease', transformOrigin: '130px 150px', transform: atras ? 'scaleX(-1)' : 'scaleX(1)' }}>
        <path d="M60 40 H200 L206 52 L200 64 L204 240 L196 260 H64 L56 240 L60 64 L54 52 Z" fill={atras ? '#f0ece0' : '#e8a530'} stroke={TINTA} strokeWidth="2" />
      </g>
      <G si={!atras}>
        <text x="130" y="88" textAnchor="middle" fontSize="20" fontWeight="900" fill="#fff" stroke="#a04a10" strokeWidth="1">CROCANTES</text>
        <ellipse cx="130" cy="125" rx="32" ry="16" fill="#f6d55c" stroke="#c8781e" strokeWidth="2" />
        <Sello x={98} y={182} t="AZÚCARES" on={i === 1 || i === 0} />
        <Sello x={162} y={182} t="SODIO" on={i === 2 || i === 0} />
        <Sello x={130} y={228} t="GRASAS SAT." on={i === 3 || i === 0} />
      </G>
      <G si={atras}>
        <Tx x={130} y={80} t="Ingredientes:" s={13} />
        {['azúcar', 'harina de trigo', 'aceite de palma', 'sal', 'colorante'].map((n, k) => (
          <g key={n}>
            <rect x="74" y={94 + k * 26} width="112" height="20" rx="4" fill={k === 0 ? '#f6d55c' : '#fff'} stroke="#bbb" />
            <text x="82" y={108 + k * 26} fontSize="11" fontWeight={k === 0 ? 800 : 500} fill={TINTA}>{k + 1}. {n}</text>
          </g>
        ))}
        <path d="M200 100 V220" stroke={ROJO} strokeWidth="3" markerEnd="url(#flecha-et)" />
        <defs><marker id="flecha-et" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill={ROJO} /></marker></defs>
      </G>
      {/* ejemplos */}
      <g transform="translate(300 150)">
        <G si={i === 1}><rect x="-14" y="-40" width="28" height="70" rx="8" fill="#5a2a1a" /><rect x="-7" y="-54" width="14" height="16" fill="#5a2a1a" /><rect x="-14" y="-14" width="28" height="18" fill="#c83a3a" /><Tx x={0} y={60} t="gaseosas, galletas, cereales" s={11} /></G>
        <G si={i === 2}><rect x="-30" y="-30" width="60" height="50" rx="4" fill="#e8c23a" stroke={TINTA} /><text x="0" y="0" textAnchor="middle" fontSize="11" fontWeight="800" fill={ROJO}>SOPA</text><Tx x={0} y={60} t="sopas de paquete, embutidos" s={11} /></G>
        <G si={i === 3}><path d="M-26 -36 h52 l-6 66 h-40 z" fill="#3f6fb8" stroke={TINTA} /><ellipse cx="0" cy="-8" rx="16" ry="9" fill="#f6d55c" /><Tx x={0} y={60} t="frituras de paquete" s={11} /></G>
        <G si={i === 0}><Tx x={0} y={-10} t="Los sellos negros avisan" s={13} /><Tx x={0} y={10} t="lo que tiene de más" s={13} /></G>
        <G si={atras}><Tx x={0} y={-30} t="Van de lo que más tiene" s={12} /><Tx x={0} y={-12} t="a lo que menos tiene" s={12} /><Tx x={0} y={20} t="si el azúcar va primero," s={12} c={ROJO} /><Tx x={0} y={38} t="tiene mucha" s={12} c={ROJO} /></G>
      </g>
    </Lienzo>
  )
}

/* ── Prevenir en la casa y la vereda ────────────────────────────────── */

const PV = ['manos', 'agua', 'calzado', 'sol', 'dientes', 'vacunas']
export function EscenaPrevenir({ fase }: { fase: string }) {
  const i = idx(PV, fase)
  const lupa: [number, number][] = [[85, 150], [175, 150], [300, 240], [330, 70], [85, 150], [175, 150]]
  return (
    <Lienzo etiqueta={`Prevenir: ${fase}`} fondo="#dceaf2">
      {/* sol */}
      <g transform="translate(350 50)">{Array.from({ length: 8 }, (_, a) => <line key={a} x1="0" y1="-20" x2="0" y2="-28" stroke="#e8a530" strokeWidth="3" transform={`rotate(${a * 45})`} />)}<circle r="15" fill="#f6c445" /></g>
      {/* casa por dentro */}
      <rect x="20" y="90" width="210" height="140" fill="#f4ead6" stroke={TINTA} strokeWidth="2" />
      <path d="M10 92 L125 40 L240 92 Z" fill="#b5462c" stroke={TINTA} strokeWidth="2" />
      <rect x="0" y="230" width="400" height="70" fill="#8fbf6a" />
      {/* lavamanos */}
      <G si={i === 0 || i === 4} o={0.5}><rect x="55" y="160" width="60" height="14" rx="4" fill="#fff" stroke="#888" /><rect x="80" y="174" width="10" height="56" fill="#ccc" /><path d="M85 140 v12 h-8" stroke="#888" strokeWidth="4" fill="none" /><G si={i === 0}><ellipse cx="102" cy="156" rx="8" ry="4" fill="#f6a0c0" /><g transform="translate(70 145)"><circle r="4" fill="#cfe6f3" /><circle cx="6" cy="-6" r="3" fill="#cfe6f3" /></g></G><G si={i === 4}><g transform="translate(100 140) rotate(-30)"><rect x="-2" y="-14" width="4" height="22" fill="#3f6fb8" /><rect x="-3" y="-18" width="6" height="6" fill="#fff" stroke="#888" /></g></G></G>
      {/* estufa con olla */}
      <G si={i === 1 || i === 5} o={0.5}><rect x="145" y="180" width="60" height="50" fill="#777" /><G si={i === 1}><rect x="152" y="152" width="46" height="28" rx="4" fill="#9a9a9a" stroke={TINTA} />{[160, 175, 190].map((x) => <path key={x} d={`M${x} 148 q4 -8 0 -16`} stroke="#aaa" strokeWidth="2" fill="none"><animate attributeName="opacity" values="0;1;0" dur="1.4s" begin={`${(x - 160) / 40}s`} repeatCount="indefinite" /></path>)}{[[163, 175], [180, 172], [190, 176]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="2.5" fill="#cfe6f3"><animate attributeName="cy" values={`${y};${y - 14}`} dur="0.9s" begin={`${k * 0.3}s`} repeatCount="indefinite" /></circle>)}</G><G si={i === 5}><rect x="150" y="120" width="50" height="36" fill="#fff" stroke={TINTA} /><text x="175" y="134" textAnchor="middle" fontSize="8" fontWeight="800" fill={AZUL}>CARNÉ DE</text><text x="175" y="146" textAnchor="middle" fontSize="8" fontWeight="800" fill={AZUL}>VACUNAS</text></G></G>
      {/* potrero con botas */}
      <G si={i === 2} o={0.5}><path d="M260 230 q20 -20 40 0 q20 -18 40 0" stroke="#5a8a3a" strokeWidth="6" fill="none" /><g transform="translate(300 250)"><path d="M-14 -24 h12 v18 h8 v8 h-20 z" fill="#2a2a2a" /><path d="M6 -24 h12 v18 h8 v8 h-20 z" fill="#2a2a2a" /></g><ellipse cx="350" cy="270" rx="22" ry="5" fill="#6a5030" opacity="0.6" /></G>
      {/* niño con gorra al sol */}
      <G si={i === 3} o={0.5}><Persona x={330} y={225} k={1.6} c="#e07a5f" /><path d="M318 166 q12 -14 24 0 h10 v4 h-34 z" fill="#3f6fb8" /></G>
      {/* lupa */}
      <circle r="44" fill="none" stroke="#f0a030" strokeWidth="4" strokeDasharray="8 6" style={{ transition: 'transform 1s cubic-bezier(.45,.05,.25,1)', transform: `translate(${lupa[i][0]}px, ${lupa[i][1]}px)` }} />
      <Tx x={200} y={285} t={['Manos limpias: antes de comer y después del baño', 'Agua segura: hervida o filtrada si no es potable', 'Calzado en tierra húmeda y potreros', 'Contra el sol: gorra, ropa y bloqueador', 'Cepillarse los dientes después de comer', 'Vacunas: el carné al día'][i]} s={12} />
    </Lienzo>
  )
}

/* ── Nutrientes: tres trabajos ──────────────────────────────────────── */

const NU = ['energia', 'construir', 'regular', 'agua-fibra']
export function EscenaPlatoNutrientes({ fase }: { fase: string }) {
  const i = idx(NU, fase)
  const zona = (k: number) => ({ transition: 'opacity 0.7s, transform 0.7s', opacity: i === k ? 1 : 0.3 })
  return (
    <Lienzo etiqueta={`Nutrientes: ${fase}`} fondo="#f4f1ea">
      <rect x="0" y="230" width="400" height="70" fill="#c9a77a" />
      <ellipse cx="170" cy="160" rx="135" ry="95" fill="#fff" stroke="#bbb" strokeWidth="3" />
      <ellipse cx="170" cy="160" rx="110" ry="74" fill="none" stroke="#e6e6e6" strokeWidth="2" />
      {/* energía: arroz, papa, plátano */}
      <g style={zona(0)}>
        {Array.from({ length: 22 }, (_, k) => <ellipse key={k} cx={100 + (k % 6) * 9 + (k % 2) * 3} cy={120 + Math.floor(k / 6) * 9} rx="4" ry="2.2" fill="#fbf8ee" stroke="#d8d0bc" />)}
        <path d="M95 175 q30 -20 60 -2 q-30 -8 -60 2 z" fill="#e8b84a" stroke="#a8782a" strokeWidth="1.5" />
        <ellipse cx="120" cy="200" rx="14" ry="10" fill="#d9b06a" stroke="#a8782a" />
      </g>
      {/* construir: huevo, fríjol, carne */}
      <g style={zona(1)}>
        <ellipse cx="200" cy="110" rx="26" ry="20" fill="#fff" stroke="#ccc" /><circle cx="200" cy="110" r="10" fill="#f6c445" />
        {Array.from({ length: 12 }, (_, k) => <ellipse key={k} cx={225 + (k % 4) * 9} cy={150 + Math.floor(k / 4) * 8} rx="4.5" ry="3" fill="#7a2a2a" />)}
        <ellipse cx="200" cy="190" rx="22" ry="12" fill="#a8523a" />
      </g>
      {/* regular: ensalada y fruta */}
      <g style={zona(2)}>
        <circle cx="255" cy="200" r="12" fill="#6a9a4a" /><circle cx="270" cy="190" r="10" fill="#8aba5a" /><circle cx="245" cy="186" r="7" fill="#d84a3a" /><rect x="262" y="202" width="14" height="5" fill="#e8902a" transform="rotate(20 262 202)" />
        <circle cx="340" cy="200" r="16" fill="#f08a2a" /><path d="M340 184 q4 -8 8 -6" stroke={VERDE} strokeWidth="2" fill="none" />
      </g>
      {/* agua y fibra */}
      <g style={zona(3)}>
        <path d="M330 80 h34 l-4 70 h-26 z" fill="#cfe6f3" stroke="#5a7a8a" strokeWidth="2" /><rect x="333" y="100" width="28" height="48" fill="#7fb5e0" opacity="0.7" />
        <g transform="translate(300 200)"><path d="M-8 -12 q8 -10 16 0 q2 14 -8 18 q-10 -4 -8 -18z" fill="#c8a43a" /></g>
      </g>
      <Tx x={200} y={28} t={['ENERGÍA: carbohidratos y grasas', 'CONSTRUIR: proteínas', 'REGULAR: vitaminas y minerales', 'AGUA Y FIBRA'][i]} s={15} c={['#c8781e', ROJO, VERDE, AZUL][i]} />
      <Tx x={200} y={275} t={['arroz, papa, plátano, aceite', 'huevo, carne, fríjol, leche', 'frutas y verduras', 'el agua es el medio; la fibra ayuda al intestino'][i]} s={12} />
    </Lienzo>
  )
}

/* ── De grande a pequeño: la digestión química ──────────────────────── */

const DGR = ['plato', 'sangre']
export function EscenaGrandePequeno({ fase }: { fase: string }) {
  const i = idx(DGR, fase)
  const roto = i === 1
  const fila = (y: number, n: number, c: string, forma: 'c' | 'r', nombre: [string, string]) => (
    <g>
      <Tx x={70} y={y + 5} t={roto ? nombre[1] : nombre[0]} s={12} c={c} />
      {Array.from({ length: n }, (_, k) => {
        const x = 150 + k * 24
        const dx = roto ? (k - n / 2) * 12 : 0
        const dy = roto ? ((k * 37) % 5 - 2) * 6 : 0
        return (
          <g key={k} style={{ transition: 'transform 1.2s cubic-bezier(.45,.05,.25,1)', transform: `translate(${dx}px, ${dy}px)` }}>
            {forma === 'c' ? <circle cx={x} cy={y} r="9" fill={c} stroke="#fff" strokeWidth="1.5" /> : <rect x={x - 9} y={y - 9} width="18" height="18" rx="3" fill={c} stroke="#fff" strokeWidth="1.5" />}
          </g>
        )
      })}
      <line x1="150" y1={y} x2={150 + (n - 1) * 24} y2={y} stroke={c} strokeWidth="3" style={{ transition: 'opacity 0.6s', opacity: roto ? 0 : 1 }} />
    </g>
  )
  return (
    <Lienzo etiqueta={`Digestión química: ${fase}`} fondo={roto ? '#f7e6e6' : '#f4f1ea'}>
      {fila(80, 8, '#e0a030', 'c', ['Almidón', 'Glucosa'])}
      {fila(150, 7, ROJO, 'r', ['Proteína', 'Aminoácidos'])}
      <g>
        <Tx x={70} y={225} t={roto ? 'Ác. grasos + glicerol' : 'Grasa'} s={12} c={VERDE} />
        <g style={{ transition: 'transform 1.2s', transform: roto ? 'translate(0px, 0px)' : 'translate(0px, 0px)' }}>
          <rect x="150" y="205" width="14" height="40" rx="3" fill="#8a6a3a" />
          {[0, 1, 2].map((k) => <line key={k} x1="164" y1={212 + k * 13} x2={roto ? 300 + k * 10 : 300} y2={212 + k * 13} stroke={VERDE} strokeWidth="6" strokeLinecap="round" style={{ transition: 'all 1.2s', transform: roto ? `translate(${40 + k * 8}px, 0px)` : 'none' }} />)}
        </g>
      </g>
      <G si={roto}>{[[120, 40], [360, 120], [130, 190]].map(([x, y], k) => <g key={k} transform={`translate(${x} ${y})`}><path d="M-10 0 l6 -6 v4 h8 v-4 l6 6 -6 6 v-4 h-8 v4 z" fill={ROJO} /></g>)}</G>
      <Tx x={200} y={280} t={roto ? 'Las enzimas los cortan: piezas pequeñas pasan a la sangre' : 'En el plato: moléculas grandes que no caben en la sangre'} s={12} c={roto ? ROJO : TINTA} />
    </Lienzo>
  )
}

/* ── Crecer y cambiar ───────────────────────────────────────────────── */

const CR = ['hipofisis', 'tiroides', 'pubertad']
export function EscenaCrecer({ fase }: { fase: string }) {
  const i = idx(CR, fase)
  const k = [0.72, 0.85, 1][i]
  return (
    <Lienzo etiqueta={`Crecer: ${fase}`} fondo="#eef0f6">
      {/* regla */}
      <rect x="40" y="20" width="26" height="250" fill="#f6e7a0" stroke="#a8842a" />
      {Array.from({ length: 13 }, (_, n) => <line key={n} x1="40" x2={n % 2 ? 50 : 56} y1={270 - n * 20} y2={270 - n * 20} stroke="#a8842a" />)}
      <rect x="0" y="270" width="400" height="30" fill="#d9cdb5" />
      {/* niño que crece */}
      <g style={{ transition: 'transform 1.4s cubic-bezier(.45,.05,.25,1)', transformOrigin: '140px 270px', transform: `scale(${k})` }}>
        <Silueta x={140} y={270} />
        <circle cx="140" cy="-0" r="0" />
        <G si={i === 0}><circle cx="140" cy="57" r="6" fill={ROJO} stroke="#fff" strokeWidth="2"><animate attributeName="r" values="5;8;5" dur="1.2s" repeatCount="indefinite" /></circle></G>
        <G si={i === 1}><path d="M128 78 q6 -8 12 0 q6 -8 12 0 q-2 10 -12 8 q-10 2 -12 -8z" fill="#d86a8a" stroke="#fff" strokeWidth="1.5" /></G>
      </g>
      <line x1="66" x2="230" y1={270 - 240 * k} y2={270 - 240 * k} stroke={AZUL} strokeWidth="2" strokeDasharray="5 4" style={{ transition: 'all 1.4s cubic-bezier(.45,.05,.25,1)' }} />
      {/* explicación a la derecha */}
      <G si={i === 0}>
        <g transform="translate(320 90)"><circle r="26" fill="#2a3a5a" /><path d="M-6 -12 a14 14 0 1 0 14 18 a11 11 0 1 1 -14 -18z" fill="#f6d55c" /><text x="14" y="-12" fontSize="11" fill="#fff">z</text><text x="20" y="-20" fontSize="9" fill="#fff">z</text></g>
        <Tx x={320} y={150} t="La hipófisis suelta la" s={12} /><Tx x={320} y={166} t="hormona del crecimiento," s={12} /><Tx x={320} y={182} t="sobre todo al dormir" s={12} c={AZUL} />
      </G>
      <G si={i === 1}><Tx x={320} y={130} t="La tiroides (en el cuello)" s={12} /><Tx x={320} y={146} t="regula el metabolismo" s={12} /><Tx x={320} y={162} t="y el desarrollo" s={12} c="#b0406a" /></G>
      <G si={i === 2}><Tx x={320} y={130} t="Las hormonas sexuales" s={12} /><Tx x={320} y={146} t="traen los cambios" s={12} /><Tx x={320} y={162} t="de la pubertad" s={12} c="#7a4fb0" /><Tx x={320} y={190} t="y un estirón" s={12} c={AZUL} /></G>
    </Lienzo>
  )
}

/* ── Nervioso y endocrino: dos formas de mandar mensajes ────────────── */

const NE = ['nervioso', 'endocrino']
export function EscenaMensajesCuerpo({ fase }: { fase: string }) {
  const i = idx(NE, fase)
  const nervio = 'M200 62 L200 120 L230 140 L248 170'
  return (
    <Lienzo etiqueta={`Mensajes del cuerpo: ${fase}`} fondo={i === 0 ? '#eef0f8' : '#f8eef0'}>
      <Silueta x={200} y={285} k={1.05} c="#f3d8c4" />
      {/* cerebro */}
      <ellipse cx="200" cy="58" rx="16" ry="11" fill="#e8a0b0" stroke="#b06070" />
      <G si={i === 0}>
        <path d={nervio} stroke="#e0a030" strokeWidth="3" fill="none" />
        <circle r="7" fill="#f6d55c" stroke="#e0a030" strokeWidth="2"><animateMotion key="n" dur="0.6s" repeatCount="indefinite" path={nervio} /></circle>
        <circle cx="250" cy="176" r="12" fill="none" stroke="#e0a030" strokeWidth="3"><animate attributeName="r" values="8;18;8" dur="0.6s" repeatCount="indefinite" /></circle>
        <Tx x={320} y={110} t="Nervioso" s={18} c="#c8781e" />
        <Tx x={320} y={132} t="impulsos por los nervios" s={11} /><Tx x={320} y={148} t="en milisegundos" s={11} /><Tx x={320} y={164} t="a un lugar preciso" s={11} /><Tx x={320} y={180} t="dura poco" s={11} />
      </G>
      <G si={i === 1}>
        {/* glándula y hormonas que viajan por la sangre a todo el cuerpo */}
        <circle cx="200" cy="100" r="7" fill="#b0406a" />
        {Array.from({ length: 16 }, (_, k) => {
          const dest: [number, number] = [[150, 130], [250, 130], [170, 190], [230, 190], [185, 260], [215, 260], [200, 160], [160, 150]][k % 8] as [number, number]
          return <circle key={k} r="4" fill="#b0406a" opacity="0.85"><animateMotion dur={`${3 + (k % 4)}s`} begin={`-${k * 0.35}s`} repeatCount="indefinite" path={`M200 100 Q${(200 + dest[0]) / 2 + (k % 2 ? 20 : -20)} ${(100 + dest[1]) / 2} ${dest[0]} ${dest[1]}`} /></circle>
        })}
        <Tx x={320} y={110} t="Endocrino" s={18} c="#b0406a" />
        <Tx x={320} y={132} t="hormonas por la sangre" s={11} /><Tx x={320} y={148} t="de minutos a años" s={11} /><Tx x={320} y={164} t="a todo el cuerpo" s={11} /><Tx x={320} y={180} t="dura más" s={11} />
      </G>
      <Tx x={80} y={40} t={i === 0 ? '¡Rápido!' : 'Despacio…'} s={16} c={i === 0 ? '#c8781e' : '#b0406a'} />
    </Lienzo>
  )
}

/* ── Las barreras del cuerpo ────────────────────────────────────────── */

const BA = ['piel', 'moco', 'lagrimas', 'estomago', 'bacterias']
export function EscenaBarreras({ fase }: { fase: string }) {
  const i = idx(BA, fase)
  const p: [number, number][] = [[160, 170], [200, 72], [200, 62], [205, 150], [200, 190]]
  const microbios: [number, number][] = [[110, 140], [300, 90], [290, 200], [100, 230]]
  return (
    <Lienzo etiqueta={`Barreras del cuerpo: ${fase}`} fondo="#eef3f6">
      <Silueta x={200} y={290} k={1.1} c={i === 0 ? '#f0c098' : '#f3d8c4'} borde={i === 0 ? '#c8781e' : '#b07a52'} />
      <G si={i === 1}><path d="M196 70 q4 8 8 0" stroke="#7aa0c0" strokeWidth="3" fill="none" />{[0, 1, 2].map((k) => <line key={k} x1={194 + k * 4} y1="66" x2={192 + k * 4} y2="60" stroke="#5a7a8a" strokeWidth="1.5"><animateTransform attributeName="transform" type="rotate" values={`-15 ${194 + k * 4} 66;15 ${194 + k * 4} 66;-15 ${194 + k * 4} 66`} dur="0.6s" repeatCount="indefinite" /></line>)}</G>
      <G si={i === 2}>{[190, 210].map((x) => <path key={x} d={`M${x} 56 q-3 8 0 12 q3 -4 0 -12z`} fill="#5f9fd6"><animateTransform attributeName="transform" type="translate" values="0 0;0 10;0 0" dur="1.6s" repeatCount="indefinite" /></path>)}<ellipse cx="200" cy="84" rx="7" ry="3" fill="#cfe6f3" /></G>
      <G si={i === 3}><path d="M190 135 q30 -10 30 15 q-5 25 -30 18 q10 -15 0 -33z" fill="#e88a6a" stroke="#a04a3a" strokeWidth="1.5" /><path d="M196 150 q10 6 18 0" stroke="#d8e84a" strokeWidth="3" fill="none" /><Tx x={250} y={140} t="ácido" s={11} c={ROJO} /></G>
      <G si={i === 4}><path d="M180 175 q20 -10 40 0 q10 14 -10 20 q-20 6 -30 -6 q-6 -8 0 -14z" fill="#e8b0a0" stroke="#a06050" strokeWidth="1.5" />{[[188, 182], [200, 178], [212, 184], [198, 190]].map(([x, y], k) => <ellipse key={k} cx={x} cy={y} rx="4" ry="2.5" fill={VERDE} />)}</G>
      {/* microbios que rebotan */}
      {microbios.map(([x, y], k) => (
        <g key={k}>
          <Microbio x={x} y={y} />
          <animateTransform attributeName="transform" type="translate" values={`0 0;${(p[i][0] - x) * 0.4} ${(p[i][1] - y) * 0.4};0 0`} dur={`${2 + k * 0.3}s`} repeatCount="indefinite" />
        </g>
      ))}
      <circle r="34" fill="none" stroke="#f0a030" strokeWidth="3" strokeDasharray="6 5" style={{ transition: 'transform 1s cubic-bezier(.45,.05,.25,1)', transform: `translate(${p[i][0]}px, ${p[i][1]}px)` }} />
      <Tx x={200} y={22} t={['Piel: una capa dura y seca que no deja pasar', 'Moco y cilios: atrapan y barren', 'Lágrimas y saliva: lavan y tienen lisozima', 'Ácido del estómago: mata microbios', 'Bacterias buenas: ocupan el lugar'][i]} s={13} />
    </Lienzo>
  )
}

/* ── Cuando las defensas fallan ─────────────────────────────────────── */

const FI = ['normal', 'exagera', 'equivoca', 'debil']
export function EscenaFallasInmune({ fase }: { fase: string }) {
  const i = idx(FI, fase)
  const propias: [number, number][] = [[80, 220], [140, 240], [260, 240], [320, 220], [200, 250]]
  return (
    <Lienzo etiqueta={`Fallas de las defensas: ${fase}`} fondo={['#eef3f6', '#f8efe0', '#f6e6ea', '#eceae6'][i]}>
      {/* células propias */}
      {propias.map(([x, y], k) => <g key={k}><ellipse cx={x} cy={y} rx="24" ry="16" fill={i === 2 && k < 2 ? '#e8a0a0' : '#f0c8a8'} stroke="#b07a52" strokeWidth="1.5" style={{ transition: 'fill 1s' }} /><circle cx={x} cy={y} r="5" fill="#a06a7a" /></g>)}
      {/* invasor según la fase */}
      <G si={i === 0}><Microbio x={200} y={120} k={1.6} /><Tx x={200} y={90} t="microbio" s={11} /></G>
      <G si={i === 1}><g transform="translate(200 120)">{Array.from({ length: 12 }, (_, a) => <line key={a} x1="0" y1="0" x2="0" y2="-12" stroke="#d8b030" strokeWidth="3" transform={`rotate(${a * 30})`} />)}<circle r="8" fill="#e8c23a" /></g><Tx x={200} y={92} t="polen: inofensivo" s={11} /></G>
      <G si={i === 3}>{[[150, 120], [220, 100], [260, 150], [180, 170], [300, 110], [120, 160], [240, 190]].map(([x, y], k) => <Microbio key={k} x={x} y={y} k={1.2} />)}</G>
      {/* defensores */}
      {[[60, 60], [110, 40], [290, 40], [340, 60], [200, 40], [60, 140], [340, 140]].map(([x, y], k) => {
        const visible = i === 3 ? k === 0 : i === 1 ? true : k < 4
        const destino: [number, number] = i === 2 ? (k % 2 ? [80, 220] : [140, 240]) : [200, 120]
        const ir = i !== 3 && visible
        return (
          <g key={k} style={{ transition: 'transform 1.4s cubic-bezier(.45,.05,.25,1), opacity 0.8s', opacity: visible ? 1 : 0, transform: ir ? `translate(${(destino[0] - x) * 0.7}px, ${(destino[1] - y) * 0.7}px)` : 'translate(0px, 0px)' }}>
            <Defensor x={x} y={y} k={i === 1 ? 1.3 : 1} />
          </g>
        )
      })}
      <Tx x={200} y={24} t={['Normal: las defensas atacan al microbio', 'Exagera: alergia a algo inofensivo', 'Se equivoca de blanco: autoinmune', 'Queda débil: inmunodeficiencia'][i]} s={14} c={i === 0 ? VERDE : ROJO} />
      <Tx x={200} y={290} t={['y dejan tranquilas las células propias', 'polen, polvo, maní: estornudos, ronchas, hinchazón', 'ataca las células del propio cuerpo', 'pocas defensas: los microbios se multiplican (VIH)'][i]} s={12} />
    </Lienzo>
  )
}

/* ── Barreras reproductivas ─────────────────────────────────────────── */

function Ranita({ x, y, c, k = 1, espejo = false }: { x: number; y: number; c: string; k?: number; espejo?: boolean }) {
  return <g transform={`translate(${x} ${y}) scale(${espejo ? -k : k} ${k})`}><ellipse rx="18" ry="12" fill={c} stroke={TINTA} strokeWidth="1.5" /><circle cx="10" cy="-10" r="5" fill={c} stroke={TINTA} strokeWidth="1.5" /><circle cx="11" cy="-11" r="2" fill={TINTA} /><path d="M-14 8 l-8 6 M-4 10 l-2 8" stroke={TINTA} strokeWidth="2" /></g>
}
const BR = ['habitat', 'temporal', 'conducta', 'mecanica', 'gametica']
export function EscenaBarrerasReproductivas({ fase }: { fase: string }) {
  const i = idx(BR, fase)
  const A = '#5aa05a', B = '#d8903a'
  return (
    <Lienzo etiqueta={`Barreras reproductivas: ${fase}`} fondo="#f2f4ea">
      <line x1="200" y1="40" x2="200" y2="265" stroke="#bbb" strokeWidth="2" strokeDasharray="5 5" />
      <G si={i !== 4}>
        <Ranita x={110} y={180} c={A} k={1.6} /><Ranita x={290} y={180} c={B} k={1.6} espejo />
      </G>
      <G si={i === 0}><rect x="30" y="200" width="150" height="40" fill="#5f9fd6" opacity="0.6" /><path d="M220 240 q40 -50 80 -10 q30 -40 70 0 V250 H220 Z" fill="#6a9a4a" /><Tx x={110} y={260} t="en el río" s={11} /><Tx x={290} y={260} t="en el bosque" s={11} /></G>
      <G si={i === 1}>{[[60, 'abril', A], [240, 'octubre', B]].map(([x, m, c]) => <g key={m as string}><rect x={x as number} y="70" width="100" height="70" rx="6" fill="#fff" stroke={TINTA} /><rect x={x as number} y="70" width="100" height="18" rx="6" fill={c as string} /><Tx x={(x as number) + 50} y={122} t={m as string} s={16} /></g>)}<Tx x={200} y={262} t="se reproducen en épocas distintas" s={12} /></G>
      <G si={i === 2}>{[[150, A, '♪ cro-cro'], [250, B, '♫ tic-tic-tic']].map(([x, c, t], k) => <g key={k}><Tx x={x as number} y={110} t={t as string} s={14} c={c as string} /><path d={`M${(x as number) - 20 + k * 0} 130 q20 -16 40 0`} stroke={c as string} strokeWidth="2" fill="none" /></g>)}<Tx x={200} y={262} t="cantos y cortejos diferentes: no se atraen" s={12} /></G>
      <G si={i === 3}><g transform="translate(160 110)"><path d="M0 -20 h24 v12 h10 v16 h-10 v12 h-24 z" fill={A} stroke={TINTA} /></g><g transform="translate(220 110)"><path d="M0 -20 h30 v8 h-14 v24 h14 v8 h-30 z" fill={B} stroke={TINTA} /></g><Tx x={200} y={262} t="los órganos no encajan" s={12} /></G>
      <G si={i === 4}>
        <circle cx="250" cy="150" r="46" fill="#f6e0b0" stroke={B} strokeWidth="3" />
        {[0, 1, 2].map((k) => <g key={k} style={{ transition: 'transform 1.4s ease', transform: `translate(${i === 4 ? 40 : 0}px, 0px)` }}><path d={`M${60} ${120 + k * 30} q-10 -6 -20 0 q-10 6 -20 0`} stroke={A} strokeWidth="2" fill="none" /><ellipse cx="70" cy={120 + k * 30} rx="9" ry="6" fill={A} /></g>)}
        <path d="M190 130 l14 14 M204 130 l-14 14" stroke={ROJO} strokeWidth="4" />
        <Tx x={200} y={262} t="óvulo y espermatozoide no se reconocen" s={12} />
      </G>
      <Tx x={200} y={28} t={['De hábitat', 'Temporal', 'De conducta', 'Mecánica', 'Gamética'][i]} s={18} c={ROJO} />
    </Lienzo>
  )
}

/* ── Hardy-Weinberg: qué rompe el equilibrio ────────────────────────── */

const HW = ['equilibrio', 'deriva', 'mutacion', 'migracion', 'azar', 'seleccion']
// 24 individuos con dos alelos cada uno (A amarillo, a verde); cada fase cambia algunos
const BASE = 'AA Aa aa Aa AA Aa Aa aa AA Aa Aa AA aa Aa AA Aa Aa AA Aa aa Aa AA Aa Aa'.split(' ')
export function EscenaHardyWeinberg({ fase }: { fase: string }) {
  const i = idx(HW, fase)
  const pob = BASE.map((g, k) => {
    if (i === 1 && k >= 8) return null // población pequeña: solo quedan 8
    if (i === 2 && k === 5) return 'AA*'
    if (i === 3 && k >= 20) return 'aa+'
    if (i === 5 && g === 'aa') return null
    return g
  })
  const vivos = pob.filter(Boolean) as string[]
  const a = vivos.join('').replace(/[^a]/g, '').length
  const q = a / (vivos.length * 2)
  const AMA = '#e8c23a', VER = '#5aa05a'
  return (
    <Lienzo etiqueta={`Hardy-Weinberg: ${fase}`} fondo="#f4f1ea">
      {BASE.map((_, k) => {
        const g = pob[k]
        const x = 40 + (k % 8) * 40, y = 70 + Math.floor(k / 8) * 50
        return (
          <g key={k} style={{ transition: 'opacity 0.8s', opacity: g ? 1 : 0.12 }}>
            <circle cx={x} cy={y} r="16" fill="#fff" stroke={g?.endsWith('+') ? AZUL : g?.endsWith('*') ? ROJO : '#bbb'} strokeWidth={g && /[*+]/.test(g) ? 3 : 1.5} />
            <circle cx={x - 6} cy={y} r="6" fill={(g ?? 'Aa')[0] === 'A' ? AMA : VER} />
            <circle cx={x + 6} cy={y} r="6" fill={(g ?? 'Aa')[1] === 'A' ? AMA : VER} />
          </g>
        )
      })}
      {i === 4 && <g><path d="M60 200 C120 170 160 230 220 190" stroke={ROJO} strokeWidth="2" fill="none" strokeDasharray="4 3" /><Tx x={140} y={226} t="solo se cruzan los parecidos" s={11} c={ROJO} /></g>}
      {/* barra de frecuencias */}
      <rect x="40" y="235" width="300" height="22" fill={AMA} />
      <rect x={40 + 300 * (1 - q)} y="235" width={300 * q} height="22" fill={VER} style={{ transition: 'all 1s ease' }} />
      <Tx x={40 + 150 * (1 - q)} y={251} t={`p = ${(1 - Number(q.toFixed(2))).toFixed(2)}`} s={11} />
      <Tx x={340 - 150 * q} y={251} t={`q = ${q.toFixed(2)}`} s={11} />
      <Tx x={200} y={30} t={['Equilibrio: las frecuencias no cambian', 'Deriva: población pequeña, el azar pesa', 'Mutación: aparece un alelo nuevo', 'Migración: llegan individuos de afuera', 'Cruces no al azar: se eligen parejas', 'Selección: los aa no sobreviven'][i]} s={13} c={i === 0 ? VERDE : ROJO} />
      <Tx x={200} y={285} t={i === 0 ? 'p + q = 1 y p² + 2pq + q² = 1 generación tras generación' : 'si se rompe una condición, la población evoluciona'} s={11} />
    </Lienzo>
  )
}

/* ── Probabilidad en un cruce Aa × Aa ───────────────────────────────── */

const PR = ['gametos', 'cruce', 'resultado']
export function EscenaProbabilidadCruce({ fase }: { fase: string }) {
  const i = idx(PR, fase)
  const AMA = '#e8c23a', VER = '#5aa05a'
  const Al = ({ x, y, l, r = 13 }: { x: number; y: number; l: string; r?: number }) => <g><circle cx={x} cy={y} r={r} fill={l === 'A' ? AMA : VER} stroke={TINTA} strokeWidth="1.5" /><text x={x} y={y + 4.5} textAnchor="middle" fontSize="13" fontWeight="800" fill={TINTA}>{l}</text></g>
  const celdas: [string, number, number][] = [['AA', 0, 0], ['Aa', 1, 0], ['Aa', 0, 1], ['aa', 1, 1]]
  return (
    <Lienzo etiqueta={`Probabilidad en el cruce: ${fase}`} fondo="#f4f1ea">
      {/* padres */}
      <g><circle cx="70" cy="60" r="24" fill="#fff" stroke="#bbb" /><Al x={60} y={60} l="A" r={9} /><Al x={80} y={60} l="a" r={9} /><Tx x={70} y={100} t="Aa" s={12} /></g>
      <g><circle cx="70" cy="200" r="24" fill="#fff" stroke="#bbb" /><Al x={60} y={200} l="A" r={9} /><Al x={80} y={200} l="a" r={9} /><Tx x={70} y={240} t="Aa" s={12} /></g>
      {/* monedas: cada gameto lleva A o a con 1/2 */}
      <G si={i === 0}>
        <g transform="translate(160 60)"><circle r="20" fill="#d8b040" stroke="#a8842a" strokeWidth="2"><animateTransform attributeName="transform" type="scale" values="1 1;0.1 1;1 1" dur="0.8s" repeatCount="indefinite" /></circle></g>
        <g transform="translate(160 200)"><circle r="20" fill="#d8b040" stroke="#a8842a" strokeWidth="2"><animateTransform attributeName="transform" type="scale" values="1 1;0.1 1;1 1" dur="0.9s" repeatCount="indefinite" /></circle></g>
        <Tx x={285} y={110} t="Cada gameto lleva A o a:" s={13} /><Tx x={285} y={132} t="como lanzar una moneda" s={13} /><Tx x={285} y={160} t="½ A · ½ a" s={16} c={ROJO} />
      </G>
      {/* cuadro de Punnett */}
      <G si={i >= 1}>
        <Al x={235} y={45} l="A" /><Al x={295} y={45} l="a" /><Al x={180} y={100} l="A" /><Al x={180} y={160} l="a" />
        {celdas.map(([g, cx, cy], k) => (
          <g key={k} style={{ transition: `opacity 0.5s ${k * 0.25}s` , opacity: i >= 1 ? 1 : 0 }}>
            <rect x={205 + cx * 60} y={70 + cy * 60} width="60" height="60" fill="#fff" stroke={TINTA} strokeWidth="1.5" />
            <Al x={222 + cx * 60} y={100 + cy * 60} l={g[0]} r={10} /><Al x={248 + cx * 60} y={100 + cy * 60} l={g[1]} r={10} />
            <Tx x={235 + cx * 60} y={124 + cy * 60} t="¼" s={10} c={ROJO} />
          </g>
        ))}
      </G>
      <G si={i === 2}>
        {[['AA', 1, AMA], ['Aa', 2, AMA], ['aa', 1, VER]].map(([g, n, c], k) => (
          <g key={k}><rect x={210 + k * 50} y={262 - (n as number) * 20} width="36" height={(n as number) * 20} fill={c as string} stroke={TINTA} /><Tx x={228 + k * 50} y={276} t={g as string} s={11} /><Tx x={228 + k * 50} y={256 - (n as number) * 20} t={['¼', '½', '¼'][k]} s={12} c={ROJO} /></g>
        ))}
        <Tx x={100} y={280} t="3 amarillas : 1 verde" s={12} c={ROJO} />
      </G>
    </Lienzo>
  )
}

