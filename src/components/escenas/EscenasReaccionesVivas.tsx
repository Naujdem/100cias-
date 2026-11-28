import type { ReactNode } from 'react'
import { Lienzo, idx } from './Molecula.tsx'
import { G, Tx } from './EscenasAmbienteVivas.tsx'
// Escenas vivas de Química (reacciones, soluciones, gases) que reemplazan tarjetas con emojis (28 nov 2026).

const TINTA = '#3a3a3a'
const ROJO = '#c43c3c'
const AZUL = '#3f6fb8'
const VERDE = '#4f8a3c'
const COL: Record<string, string> = { H: '#ffffff', O: '#e2685c', C: '#3a3a3a', Na: '#9a6ac8', Fe: '#b0603a', Cl: '#5aa84a', S: '#e8c23a', Ca: '#8aa0b0', N: '#4a74c9' }

/** bola con su símbolo */
function At({ x, y, e, r = 13, carga }: { x: number; y: number; e: string; r?: number; carga?: string }) {
  const claro = e === 'H' || e === 'S'
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={COL[e] ?? '#bbb'} stroke={TINTA} strokeWidth="1.5" />
      <text x={x} y={y + r * 0.35} textAnchor="middle" fontSize={r * 0.85} fontWeight="800" fill={claro ? TINTA : '#fff'}>{e}</text>
      {carga && <text x={x + r * 0.8} y={y - r * 0.7} fontSize={r * 0.9} fontWeight="800" fill={ROJO}>{carga}</text>}
    </g>
  )
}
const L = ({ a, b, d = false }: { a: [number, number]; b: [number, number]; d?: boolean }) => (
  <g>
    <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={TINTA} strokeWidth="3" />
    {d && <line x1={a[0] + 4} y1={a[1] + 4} x2={b[0] + 4} y2={b[1] + 4} stroke={TINTA} strokeWidth="3" />}
  </g>
)
function Vaso({ x, y, w = 100, h = 110, c = '#cfe6f3', nivel = 0.7, children }: { x: number; y: number; w?: number; h?: number; c?: string; nivel?: number; children?: ReactNode }) {
  return (
    <g>
      <rect x={x - w / 2 + 3} y={y - h * nivel} width={w - 6} height={h * nivel - 3} fill={c} style={{ transition: 'all 1.2s ease' }} />
      {children}
      <path d={`M${x - w / 2} ${y - h} V${y} H${x + w / 2} V${y - h}`} fill="none" stroke={TINTA} strokeWidth="2.5" />
    </g>
  )
}

/* ── Sal neutra y sal ácida ─────────────────────────────────────────── */

const SA = ['neutra', 'acida']
export function EscenaSalAcida({ fase }: { fase: string }) {
  const i = idx(SA, fase)
  const acida = i === 1
  return (
    <Lienzo etiqueta={`Sal neutra o ácida: ${fase}`}>
      {/* ion carbonato con o sin H */}
      <L a={[200, 150]} b={[200, 100]} d /><L a={[200, 150]} b={[155, 178]} /><L a={[200, 150]} b={[245, 178]} />
      <At x={200} y={150} e="C" r={16} /><At x={200} y={100} e="O" r={15} /><At x={155} y={178} e="O" r={15} carga={acida ? undefined : '−'} /><At x={245} y={178} e="O" r={15} carga="−" />
      <g style={{ transition: 'opacity 0.8s, transform 1.2s cubic-bezier(.45,.05,.25,1)', opacity: acida ? 1 : 0, transform: acida ? 'translate(0px, 0px)' : 'translate(-40px, 30px)' }}><line x1="155" y1="178" x2="125" y2="200" stroke={TINTA} strokeWidth="3" /><At x={122} y={203} e="H" r={9} /></g>
      {/* iones sodio */}
      <At x={300} y={120} e="Na" r={15} carga="+" />
      <g style={{ transition: 'opacity 0.8s', opacity: acida ? 0 : 1 }}><At x={100} y={120} e="Na" r={15} carga="+" /></g>
      <Tx x={200} y={34} t={acida ? 'Sal ácida: conserva un H del ácido' : 'Sal neutra: el ácido perdió todos sus H'} s={15} c={acida ? ROJO : AZUL} />
      <Tx x={200} y={250} t={acida ? 'NaHCO₃: bicarbonato de sodio' : 'Na₂CO₃: carbonato de sodio'} s={15} />
      <Tx x={200} y={272} t={acida ? 'hidrogenocarbonato: el «bi» del nombre tradicional' : 'dos Na⁺ para las dos cargas del carbonato'} s={11} />
    </Lienzo>
  )
}

/* ── Balanceo redox: el alto horno ──────────────────────────────────── */

const RX = ['estados', 'electrones', 'igualar', 'revisar']
export function EscenaRedoxAltoHorno({ fase }: { fase: string }) {
  const i = idx(RX, fase)
  const coef = i >= 2
  const T = (x: number, t: string, c = TINTA) => <text x={x} y="150" textAnchor="middle" fontSize="22" fontWeight="800" fill={c}>{t}</text>
  const N = (x: number, t: string, c: string) => <text x={x} y="116" textAnchor="middle" fontSize="13" fontWeight="800" fill={c}>{t}</text>
  return (
    <Lienzo etiqueta={`Balanceo redox: ${fase}`}>
      {T(58, 'Fe₂O₃')}{T(110, '+')}
      <g style={{ transition: 'opacity 0.6s', opacity: coef ? 1 : 0 }}>{T(136, '3', ROJO)}{T(250, '2', ROJO)}{T(326, '3', ROJO)}</g>
      {T(166, 'CO')}{T(212, '→')}{T(274, 'Fe')}{T(304, '+')}{T(360, 'CO₂')}
      <G si={i >= 0}>{N(48, '+3', AZUL)}{N(166, '+2', VERDE)}{N(274, '0', AZUL)}{N(360, '+4', VERDE)}</G>
      <G si={i >= 1}>
        <path d="M48 100 Q160 40 274 100" stroke={AZUL} strokeWidth="2.5" fill="none" strokeDasharray="5 4" />
        <Tx x={170} y={58} t="Fe₂ gana 2 × 3 = 6 e⁻ (se reduce)" s={12} c={AZUL} />
        <path d="M166 168 Q263 220 360 168" stroke={VERDE} strokeWidth="2.5" fill="none" strokeDasharray="5 4" />
        <Tx x={264} y={226} t="cada C pierde 2 e⁻ (se oxida)" s={12} c={VERDE} />
        {[0, 1, 2].map((k) => <circle key={k} r="5" fill="#f6d55c" stroke="#c8a030"><animateMotion dur="2s" begin={`-${k * 0.66}s`} repeatCount="indefinite" path="M360 168 Q263 220 166 168" /></circle>)}
      </G>
      <G si={i === 2}><Tx x={200} y={262} t="6 = 2 × 3 → se necesitan 3 CO" s={15} c={ROJO} /></G>
      <G si={i === 3}>
        <Tx x={200} y={256} t="Fe: 2 = 2 · C: 3 = 3 · O: 3 + 3 = 6 = 6 ✔" s={14} c={VERDE} />
        <Tx x={200} y={278} t="Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂" s={13} />
      </G>
      <Tx x={200} y={30} t={['1. Números de oxidación', '2. ¿Quién gana y quién pierde electrones?', '3. Igualar los electrones', '4. Tanteo y revisar'][i]} s={15} c={AZUL} />
    </Lienzo>
  )
}

/* ── Fórmula empírica y molecular ───────────────────────────────────── */

const FE = ['cien-gramos', 'moles', 'dividir', 'molecular']
export function EscenaFormulaEmpirica({ fase }: { fase: string }) {
  const i = idx(FE, fase)
  const datos = [
    { e: 'C', g: 40, n: 3.33, r: 1, c: '#555' },
    { e: 'H', g: 6.7, n: 6.7, r: 2, c: '#b8c4cc' },
    { e: 'O', g: 53.3, n: 3.33, r: 1, c: '#e2685c' },
  ]
  const alto = (d: (typeof datos)[0]) => [d.g * 2.6, d.n * 18, d.r * 50, d.r * 50][i]
  const rot = [(d: (typeof datos)[0]) => `${d.g} g`, (d: (typeof datos)[0]) => `${d.n} mol`, (d: (typeof datos)[0]) => `${d.r}`, (d: (typeof datos)[0]) => `${d.r * 6}`][i]
  return (
    <Lienzo etiqueta={`Fórmula empírica: ${fase}`}>
      <line x1="60" y1="230" x2="250" y2="230" stroke={TINTA} strokeWidth="2" />
      {datos.map((d, k) => (
        <g key={d.e}>
          <rect x={80 + k * 60} y={230 - alto(d)} width="40" height={alto(d)} fill={d.c} stroke={TINTA} style={{ transition: 'all 1.2s cubic-bezier(.45,.05,.25,1)' }} />
          <Tx x={100 + k * 60} y={222 - alto(d)} t={rot(d)} s={12} />
          <Tx x={100 + k * 60} y={250} t={d.e} s={16} />
        </g>
      ))}
      <g transform="translate(320 150)">
        <G si={i === 0}><Tx x={0} y={-10} t="En 100 g de la" s={12} /><Tx x={0} y={6} t="muestra hay…" s={12} /></G>
        <G si={i === 1}><Tx x={0} y={-10} t="gramos ÷ masa molar" s={12} /><Tx x={0} y={8} t="C 12 · H 1 · O 16" s={11} c={AZUL} /></G>
        <G si={i === 2}><Tx x={0} y={-14} t="÷ el menor (3,33)" s={12} /><Tx x={0} y={12} t="CH₂O" s={22} c={ROJO} /><Tx x={0} y={32} t="fórmula empírica" s={11} /></G>
        <G si={i === 3}><Tx x={0} y={-24} t="masa molar real: 180" s={11} /><Tx x={0} y={-8} t="180 ÷ 30 = 6" s={12} c={AZUL} /><Tx x={0} y={18} t="C₆H₁₂O₆" s={22} c={ROJO} /><Tx x={0} y={38} t="glucosa: fórmula molecular" s={11} /></G>
      </g>
      <Tx x={200} y={32} t={['1. Suponer 100 g', '2. Pasar a moles', '3. Dividir por el menor', '4. Fórmula molecular'][i]} s={16} c={AZUL} />
    </Lienzo>
  )
}

/* ── Rendimiento teórico y real ─────────────────────────────────────── */

const RE = ['teorico', 'real']
export function EscenaRendimiento({ fase }: { fase: string }) {
  const i = idx(RE, fase)
  const real = i === 1
  return (
    <Lienzo etiqueta={`Rendimiento: ${fase}`}>
      {/* balanza con el producto */}
      <rect x="70" y="210" width="130" height="30" rx="4" fill="#ddd" stroke={TINTA} />
      <rect x="95" y="216" width="80" height="18" fill="#1f3a2a" /><text x="135" y="230" textAnchor="middle" fontSize="13" fontWeight="800" fill="#7fe0a0" fontFamily="monospace">{real ? '40,0 g' : '--,- g'}</text>
      <path d={`M85 210 Q135 ${real ? 150 : 205} 185 210 Z`} fill="#f0f0e8" stroke="#bbb" style={{ transition: 'd 1.2s' }} />
      {/* barras */}
      <line x1="240" y1="240" x2="370" y2="240" stroke={TINTA} strokeWidth="2" />
      <rect x="255" y={240 - 150} width="44" height="150" fill="#d8e4f0" stroke={AZUL} strokeDasharray="5 4" />
      <Tx x={277} y={82} t="50 g" s={12} c={AZUL} /><Tx x={277} y={258} t="teórico" s={11} />
      <rect x="315" y={real ? 240 - 120 : 240} width="44" height={real ? 120 : 0} fill={VERDE} style={{ transition: 'all 1.4s cubic-bezier(.45,.05,.25,1)' }} />
      <G si={real}><Tx x={337} y={112} t="40 g" s={12} c={VERDE} /></G><Tx x={337} y={258} t="real" s={11} />
      <Tx x={200} y={32} t={real ? 'Rendimiento real: lo que se mide' : 'Rendimiento teórico: lo que dice el cálculo'} s={15} c={real ? VERDE : AZUL} />
      <Tx x={200} y={56} t={real ? 'casi siempre menor: pérdidas, impurezas, reacciones de lado' : 'sale de la estequiometría: es el máximo posible'} s={11} />
      <G si={real}><Tx x={135} y={110} t="40 ÷ 50 × 100 = 80 %" s={15} c={ROJO} /></G>
    </Lienzo>
  )
}

/* ── Richter: el triángulo de masas ─────────────────────────────────── */

const RI = ['h2o', 'ch4', 'co2']
export function EscenaRichter({ fase }: { fase: string }) {
  const i = idx(RI, fase)
  const P: Record<string, [number, number]> = { H: [200, 70], C: [90, 240], O: [310, 240] }
  const lados: [string, string, string, string][] = [['H', 'O', '1 g H con 8 g O', 'H₂O'], ['H', 'C', '1 g H con 3 g C', 'CH₄'], ['C', 'O', '3 g C con 8 g O', 'CO₂']]
  return (
    <Lienzo etiqueta={`Proporciones recíprocas: ${fase}`}>
      {lados.map(([a, b, t, f], k) => {
        const A = P[a], B = P[b]
        const on = k === i
        const mx = (A[0] + B[0]) / 2 + (k === 2 ? 0 : k === 0 ? 40 : -40), my = (A[1] + B[1]) / 2 + (k === 2 ? -30 : -6)
        return (
          <g key={f} style={{ transition: 'opacity 0.6s', opacity: on ? 1 : 0.3 }}>
            <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={on ? ROJO : '#999'} strokeWidth={on ? 6 : 3} />
            <Tx x={mx} y={my} t={f} s={14} c={on ? ROJO : TINTA} />
            <Tx x={mx} y={my + 16} t={t} s={11} />
          </g>
        )
      })}
      {Object.entries(P).map(([e, [x, y]]) => <At key={e} x={x} y={y} e={e} r={24} />)}
      <Tx x={200} y={26} t="Si 1 g de H se une con 8 g de O y con 3 g de C…" s={12} />
      <Tx x={200} y={292} t={i === 2 ? '…entonces C y O se unen en proporción 3 : 8 (o un múltiplo) ✔' : 'cada lado del triángulo es un compuesto'} s={12} c={i === 2 ? VERDE : TINTA} />
    </Lienzo>
  )
}

/* ── Un compuesto, tres nombres ─────────────────────────────────────── */

const TN = ['sistematico', 'stock', 'tradicional']
export function EscenaTresNombres({ fase }: { fase: string }) {
  const i = idx(TN, fase)
  const fe: [number, number][] = [[150, 150], [250, 150]]
  const o: [number, number][] = [[100, 110], [200, 190], [300, 110]]
  return (
    <Lienzo etiqueta={`Nombres de Fe₂O₃: ${fase}`}>
      <L a={o[0]} b={fe[0]} /><L a={fe[0]} b={o[1]} /><L a={o[1]} b={fe[1]} /><L a={fe[1]} b={o[2]} />
      {fe.map(([x, y], k) => <g key={k}><At x={x} y={y} e="Fe" r={20} /><G si={i === 1}><Tx x={x} y={y - 28} t="+3" s={13} c={ROJO} /></G></g>)}
      {o.map(([x, y], k) => <At key={k} x={x} y={y} e="O" r={17} />)}
      <G si={i === 0}>{fe.map(([x, y], k) => <Tx key={k} x={x} y={y + 40} t={k === 0 ? 'di' : ''} s={13} c={ROJO} />)}<Tx x={200} y={228} t="tri" s={13} c={ROJO} /></G>
      <Tx x={200} y={30} t="Fe₂O₃" s={20} />
      <g style={{ transition: 'opacity 0.5s' }}>
        <Tx x={200} y={258} t={['trióxido de dihierro', 'óxido de hierro (III)', 'óxido férrico'][i]} s={18} c={AZUL} />
        <Tx x={200} y={282} t={['Sistemático: prefijos que cuentan los átomos', 'Stock: el estado de oxidación en números romanos', 'Tradicional: -oso (menor) e -ico (mayor)'][i]} s={11} />
      </g>
    </Lienzo>
  )
}

/* ── Óxido y peróxido ───────────────────────────────────────────────── */

const OP = ['oxido', 'peroxido']
export function EscenaOxidoPeroxido({ fase }: { fase: string }) {
  const i = idx(OP, fase)
  const per = i === 1
  return (
    <Lienzo etiqueta={`Óxido o peróxido: ${fase}`}>
      <G si={!per}>
        <L a={[160, 150]} b={[200, 120]} /><L a={[200, 120]} b={[240, 150]} />
        <At x={200} y={120} e="O" r={20} /><At x={160} y={150} e="H" r={12} /><At x={240} y={150} e="H" r={12} />
        <Tx x={200} y={86} t="−2" s={14} c={ROJO} />
        <Tx x={200} y={200} t="H₂O, Na₂O: el oxígeno trabaja con −2" s={13} />
      </G>
      <G si={per}>
        <L a={[130, 160]} b={[175, 130]} /><L a={[175, 130]} b={[225, 130]} /><L a={[225, 130]} b={[270, 100]} />
        <At x={175} y={130} e="O" r={20} /><At x={225} y={130} e="O" r={20} /><At x={130} y={160} e="H" r={12} /><At x={270} y={100} e="H" r={12} />
        <Tx x={175} y={98} t="−1" s={14} c={ROJO} /><Tx x={225} y={164} t="−1" s={14} c={ROJO} />
        <Tx x={200} y={200} t="H₂O₂: hay un enlace O–O; no se simplifica" s={13} />
        {/* se descompone y burbujea */}
        <rect x="150" y="225" width="100" height="45" fill="#cfe6f3" stroke={TINTA} />
        {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={162 + k * 18} cy="265" r="3.5" fill="#fff" stroke="#8ab"><animate attributeName="cy" values="265;228" dur="1.4s" begin={`-${k * 0.28}s`} repeatCount="indefinite" /></circle>)}
        <Tx x={320} y={252} t="2 H₂O₂ → 2 H₂O + O₂" s={11} c={AZUL} />
      </G>
      <Tx x={200} y={34} t={per ? 'Peróxido: cada oxígeno con −1' : 'Óxido: oxígeno con −2'} s={16} c={per ? ROJO : AZUL} />
    </Lienzo>
  )
}

/* ── Exotérmica y endotérmica ───────────────────────────────────────── */

const EE = ['exotermica', 'endotermica']
export function EscenaExoEndo({ fase }: { fase: string }) {
  const i = idx(EE, fase)
  const exo = i === 0
  const nivel = exo ? 0.82 : 0.28
  return (
    <Lienzo etiqueta={`Energía de la reacción: ${fase}`} fondo={exo ? '#f8ece4' : '#e6eef8'}>
      <Vaso x={100} y={240} c={exo ? '#f0b090' : '#a8c8ec'}>
        {[0, 1, 2].map((k) => <path key={k} d={`M${80 + k * 20} 120 q${exo ? 8 : -8} -10 0 -20`} stroke={exo ? ROJO : AZUL} strokeWidth="3" fill="none"><animateTransform attributeName="transform" type="translate" values={exo ? '0 10;0 -30' : '0 -30;0 10'} dur="1.6s" begin={`-${k * 0.5}s`} repeatCount="indefinite" /><animate attributeName="opacity" values="0;1;0" dur="1.6s" begin={`-${k * 0.5}s`} repeatCount="indefinite" /></path>)}
      </Vaso>
      {/* termómetro */}
      <rect x="160" y="80" width="14" height="150" rx="7" fill="#fff" stroke={TINTA} />
      <rect x="163" y={226 - 140 * nivel} width="8" height={140 * nivel} fill={ROJO} style={{ transition: 'all 1.4s ease' }} />
      <circle cx="167" cy="232" r="11" fill={ROJO} stroke={TINTA} />
      {/* diagrama de energía */}
      <line x1="230" y1="70" x2="230" y2="240" stroke={TINTA} strokeWidth="2" /><line x1="230" y1="240" x2="380" y2="240" stroke={TINTA} strokeWidth="2" />
      <Tx x={222} y={62} t="energía" s={10} a="start" />
      <line x1="245" y1={exo ? 110 : 190} x2="290" y2={exo ? 110 : 190} stroke={AZUL} strokeWidth="5" style={{ transition: 'all 1.2s' }} />
      <line x1="320" y1={exo ? 190 : 110} x2="365" y2={exo ? 190 : 110} stroke={VERDE} strokeWidth="5" style={{ transition: 'all 1.2s' }} />
      <path d={exo ? 'M290 110 Q305 70 320 190' : 'M290 190 Q305 60 320 110'} stroke="#999" strokeWidth="2" fill="none" strokeDasharray="4 3" style={{ transition: 'd 1.2s' }} />
      <Tx x={267} y={exo ? 100 : 180} t="reactivos" s={10} c={AZUL} /><Tx x={342} y={exo ? 180 : 100} t="productos" s={10} c={VERDE} />
      <path d={exo ? 'M380 150 l-14 -8 v16 z' : 'M366 150 l14 -8 v16 z'} fill={exo ? ROJO : AZUL} />
      <Tx x={200} y={32} t={exo ? 'Exotérmica: libera energía' : 'Endotérmica: absorbe energía'} s={16} c={exo ? ROJO : AZUL} />
      <Tx x={200} y={275} t={exo ? 'combustión, respiración, cal viva + agua: se calienta' : 'fotosíntesis, calcinar la caliza, cocinar: hay que dar energía'} s={11} />
    </Lienzo>
  )
}

/* ── Tres porcentajes ───────────────────────────────────────────────── */

const TP = ['mm', 'vv', 'mv']
export function EscenaTresPorcentajes({ fase }: { fase: string }) {
  const i = idx(TP, fase)
  return (
    <Lienzo etiqueta={`Porcentajes: ${fase}`}>
      <G si={i === 0}>
        <rect x="110" y="200" width="180" height="30" rx="4" fill="#ddd" stroke={TINTA} /><rect x="160" y="206" width="80" height="18" fill="#1f3a2a" /><text x="200" y="220" textAnchor="middle" fontSize="13" fontWeight="800" fill="#7fe0a0" fontFamily="monospace">100 g</text>
        <path d="M130 200 q70 -70 140 0 z" fill="#c8a46a" stroke="#8a6a3a" />
        {Array.from({ length: 10 }, (_, k) => <circle key={k} cx={165 + (k % 5) * 16} cy={180 - Math.floor(k / 5) * 14} r="4" fill={k < 2 ? '#4a74c9' : '#a8843a'} />)}
        <Tx x={200} y={120} t="un abono: 20 g de nitrógeno en 100 g" s={12} /><Tx x={200} y={260} t="% m/m = g de soluto en 100 g de solución" s={13} c={AZUL} />
      </G>
      <G si={i === 1}>
        <rect x="178" y="70" width="44" height="160" fill="none" stroke={TINTA} strokeWidth="2.5" />
        <rect x="181" y={230 - 112} width="38" height="112" fill="#cfe6f3" />
        <rect x="181" y={230 - 112} width="38" height="78" fill="#e8d0f0" opacity="0.9"><animate attributeName="height" values="0;78;78" dur="3s" repeatCount="1" fill="freeze" /></rect>
        {[30, 70, 100].map((v) => <g key={v}><line x1="222" x2="232" y1={230 - v * 1.12} y2={230 - v * 1.12} stroke={TINTA} /><Tx x={250} y={234 - v * 1.12} t={`${v} mL`} s={10} /></g>)}
        <Tx x={110} y={150} t="70 mL de alcohol" s={12} c="#8a4aa0" /><Tx x={110} y={168} t="+ agua hasta 100 mL" s={12} c={AZUL} />
        <Tx x={200} y={260} t="% V/V: alcohol al 70 %" s={13} c={AZUL} />
      </G>
      <G si={i === 2}>
        <path d="M160 70 h80 v120 q-40 30 -80 0 z" fill="#eef6fa" stroke={TINTA} strokeWidth="2" />
        <line x1="200" y1="210" x2="200" y2="240" stroke="#999" strokeWidth="3" />
        {[0, 1, 2].map((k) => <circle key={k} cx="200" cy="216" r="3" fill="#9ac0e0"><animate attributeName="cy" values="212;240" dur="1.2s" begin={`-${k * 0.4}s`} repeatCount="indefinite" /></circle>)}
        <text x="200" y="120" textAnchor="middle" fontSize="13" fontWeight="800" fill={AZUL}>SUERO</text><text x="200" y="140" textAnchor="middle" fontSize="12" fill={TINTA}>NaCl 0,9 %</text>
        <Tx x={310} y={140} t="0,9 g de sal" s={12} /><Tx x={310} y={156} t="en 100 mL" s={12} />
        <Tx x={200} y={268} t="% m/V = g de soluto en 100 mL de solución" s={13} c={AZUL} />
      </G>
      <Tx x={200} y={34} t={['% m/m (masa en masa)', '% V/V (volumen en volumen)', '% m/V (masa en volumen)'][i]} s={16} c={AZUL} />
      <Tx x={200} y={290} t="siempre: soluto ÷ solución × 100" s={10} />
    </Lienzo>
  )
}

/* ── Equivalentes: normalidad ───────────────────────────────────────── */

const EQ = ['hcl', 'h2so4', 'naoh', 'caoh2']
export function EscenaEquivalentes({ fase }: { fase: string }) {
  const i = idx(EQ, fase)
  const acido = i < 2
  const n = [1, 2, 1, 2][i]
  const resto = ['Cl⁻', 'SO₄²⁻', 'Na⁺', 'Ca²⁺'][i]
  const ion = acido ? 'H⁺' : 'OH⁻'
  return (
    <Lienzo etiqueta={`Equivalentes: ${fase}`}>
      <Vaso x={200} y={250} w={220} h={170} c="#e6f0f6" nivel={0.85}>
        <g transform="translate(200 175)">
          <circle r="22" fill={acido ? '#5aa84a' : '#8aa0b0'} stroke={TINTA} /><text y="5" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">{resto}</text>
          {Array.from({ length: n }, (_, k) => (
            <g key={`${fase}-${k}`}>
              <g><circle r="15" fill={acido ? '#fff' : '#e2685c'} stroke={acido ? ROJO : TINTA} strokeWidth="2" /><text y="5" textAnchor="middle" fontSize="11" fontWeight="800" fill={acido ? ROJO : '#fff'}>{ion}</text>
                <animateTransform attributeName="transform" type="translate" values={`${k ? 26 : -26} 0;${k ? 70 : -70} ${k ? -30 : -30}`} dur="1.4s" fill="freeze" /></g>
            </g>
          ))}
        </g>
      </Vaso>
      <Tx x={200} y={34} t={['HCl suelta 1 H⁺', 'H₂SO₄ suelta 2 H⁺', 'NaOH suelta 1 OH⁻', 'Ca(OH)₂ suelta 2 OH⁻'][i]} s={16} c={acido ? ROJO : AZUL} />
      <Tx x={200} y={58} t={n === 1 ? '1 M = 1 N' : '1 M = 2 N'} s={16} />
      <Tx x={200} y={285} t="normalidad = molaridad × iones H⁺ u OH⁻ que suelta" s={11} />
    </Lienzo>
  )
}

/* ── Leer el número K ───────────────────────────────────────────────── */

const LK = ['k-grande', 'k-pequena', 'q-menor', 'q-mayor']
export function EscenaLeerK({ fase }: { fase: string }) {
  const i = idx(LK, fase)
  const prod = [16, 2, 12, 12][i] // productos (de 18) en el equilibrio que se muestra
  const ahora = [16, 2, 5, 17][i]
  const n = 18
  return (
    <Lienzo etiqueta={`Constante de equilibrio: ${fase}`}>
      <path d="M140 80 h40 v40 l50 110 h-140 l50 -110 z" fill="#f0f4f8" stroke={TINTA} strokeWidth="2.5" />
      {Array.from({ length: n }, (_, k) => {
        const x = 120 + (k % 6) * 17 + (Math.floor(k / 6) % 2) * 8, y = 165 + Math.floor(k / 6) * 20
        const esProd = k < ahora
        return <circle key={k} cx={x} cy={y} r="7" fill={esProd ? '#e0902a' : AZUL} stroke={TINTA} strokeWidth="1" style={{ transition: `fill 0.6s ${k * 0.08}s` }} />
      })}
      <Tx x={70} y={262} t="● reactivos" s={11} c={AZUL} /><Tx x={250} y={262} t="● productos" s={11} c="#e0902a" />
      <g transform="translate(320 150)">
        <G si={i === 0}><Tx x={0} y={-10} t="K ≫ 1" s={22} c="#e0902a" /><Tx x={0} y={14} t="casi todo es producto" s={11} /></G>
        <G si={i === 1}><Tx x={0} y={-10} t="K ≪ 1" s={22} c={AZUL} /><Tx x={0} y={14} t="casi todo es reactivo" s={11} /></G>
        <G si={i === 2}><Tx x={0} y={-10} t="Q < K" s={22} /><Tx x={0} y={14} t="faltan productos:" s={11} /><Tx x={0} y={30} t="avanza →" s={14} c="#e0902a" /></G>
        <G si={i === 3}><Tx x={0} y={-10} t="Q > K" s={22} /><Tx x={0} y={14} t="sobran productos:" s={11} /><Tx x={0} y={30} t="← retrocede" s={14} c={AZUL} /></G>
      </g>
      {(i === 2 || i === 3) && <Tx x={200} y={290} t={`ahora: ${ahora} de ${n} son productos; en el equilibrio serían ${prod}`} s={11} />}
      <Tx x={200} y={32} t={['K grande', 'K pequeña', 'Q menor que K', 'Q mayor que K'][i]} s={16} c={AZUL} />
    </Lienzo>
  )
}

/* ── Las tres leyes de los gases ────────────────────────────────────── */

const LG = ['boyle', 'charles', 'gay-lussac']
function Particulas({ x0, y0, w, h, n = 10, v = 1 }: { x0: number; y0: number; w: number; h: number; n?: number; v?: number }) {
  return (
    <g>
      {Array.from({ length: n }, (_, k) => {
        const px = x0 + w * 0.25 + ((k * 37) % (w * 0.5)), py = y0 + h * 0.25 + ((k * 53) % (h * 0.5))
        const dx = ((k % 3) - 1) * w * 0.2, dy = (((k + 1) % 3) - 1) * h * 0.2
        return <circle key={k} cx={px} cy={py} r="4" fill={AZUL}><animateTransform attributeName="transform" type="translate" values={`0 0;${dx} ${dy};0 0`} dur={`${(1.6 + (k % 4) * 0.3) / v}s`} repeatCount="indefinite" /></circle>
      })}
    </g>
  )
}
export function EscenaTresLeyesGases({ fase }: { fase: string }) {
  const i = idx(LG, fase)
  return (
    <Lienzo etiqueta={`Leyes de los gases: ${fase}`}>
      <G si={i === 0}>
        {/* jeringa: el émbolo baja, V baja y P sube */}
        <rect x="120" y="70" width="110" height="170" fill="none" stroke={TINTA} strokeWidth="2.5" />
        <g style={{ animation: 'embolo-lg 4s ease-in-out infinite' }}><rect x="122" y="110" width="106" height="10" fill="#888" /><rect x="170" y="40" width="10" height="72" fill="#888" /></g>
        <g style={{ animation: 'caja-lg 4s ease-in-out infinite', transformOrigin: '175px 238px' }}><Particulas x0={124} y0={122} w={102} h={116} n={12} /></g>
        <Tx x={300} y={120} t="T fija" s={13} c="#999" /><Tx x={300} y={150} t="P₁V₁ = P₂V₂" s={16} c={AZUL} /><Tx x={300} y={176} t="menos volumen →" s={11} /><Tx x={300} y={192} t="más presión" s={11} />
      </G>
      <G si={i === 1}>
        {/* globo que se calienta */}
        <g style={{ animation: 'globo-lg 4s ease-in-out infinite', transformOrigin: '170px 200px' }}><ellipse cx="170" cy="140" rx="50" ry="60" fill="#f0a0a0" stroke={TINTA} strokeWidth="2" /><Particulas x0={130} y0={95} w={80} h={90} n={10} v={1.6} /></g>
        <path d="M170 200 l-8 12 h16 z" fill="#d07070" />
        <rect x="130" y="240" width="80" height="14" fill="#555" />{[150, 170, 190].map((x) => <path key={x} d={`M${x} 238 q-6 -12 0 -22 q6 10 0 22z`} fill="#4a7ad8" />)}
        <Tx x={300} y={120} t="P fija" s={13} c="#999" /><Tx x={300} y={150} t="V₁/T₁ = V₂/T₂" s={16} c={AZUL} /><Tx x={300} y={176} t="más temperatura →" s={11} /><Tx x={300} y={192} t="más volumen" s={11} />
      </G>
      <G si={i === 2}>
        {/* olla a presión: V fijo, T sube, P sube */}
        <rect x="110" y="120" width="130" height="100" rx="6" fill="#bbb" stroke={TINTA} strokeWidth="2" />
        <rect x="104" y="112" width="142" height="12" rx="4" fill="#999" stroke={TINTA} />
        <Particulas x0={114} y0={126} w={122} h={90} n={12} v={2.2} />
        <g transform="translate(200 98)"><circle r="14" fill="#fff" stroke={TINTA} /><line y2="-10" stroke={ROJO} strokeWidth="2.5"><animateTransform attributeName="transform" type="rotate" values="-60;60;-60" dur="4s" repeatCount="indefinite" /></line></g>
        <rect x="120" y="250" width="110" height="14" fill="#555" />{[140, 175, 210].map((x) => <path key={x} d={`M${x} 248 q-6 -12 0 -22 q6 10 0 22z`} fill="#4a7ad8" />)}
        <Tx x={310} y={120} t="V fijo" s={13} c="#999" /><Tx x={310} y={150} t="P₁/T₁ = P₂/T₂" s={16} c={AZUL} /><Tx x={310} y={176} t="más temperatura →" s={11} /><Tx x={310} y={192} t="más presión" s={11} />
      </G>
      <style>{'@keyframes embolo-lg { 0%,100% { transform: translateY(0) } 50% { transform: translateY(60px) } } @keyframes caja-lg { 0%,100% { transform: scaleY(1) } 50% { transform: scaleY(0.52) } } @keyframes globo-lg { 0%,100% { transform: scale(0.8) } 50% { transform: scale(1.08) } }'}</style>
      <Tx x={200} y={32} t={['Boyle', 'Charles', 'Gay-Lussac'][i]} s={18} c={AZUL} />
      <Tx x={200} y={285} t="juntas: P₁V₁/T₁ = P₂V₂/T₂ (T en kelvin)" s={11} />
    </Lienzo>
  )
}
