import type { ReactNode } from 'react'
import { Lienzo, idx, Molecula, construir, hexagono, grupo } from './Molecula.tsx'
import type { Mol, Atomo, Enlace } from './Molecula.tsx'
import { G, Tx } from './EscenasAmbienteVivas.tsx'
// Escenas vivas de Química orgánica que reemplazan tarjetas con emojis (28 nov 2026).

const TINTA = '#3a3a3a'
const ROJO = '#c43c3c'
const AZUL = '#3f6fb8'
const VERDE = '#4f8a3c'

/** cambia los H de ciertos átomos por otro elemento (F, Cl…) */
function cambiarH(m: Mol, cuales: (iH: number, iC: number) => string | null): Mol {
  const at = m.at.map((a) => [...a] as Atomo)
  for (const [a, b] of m.en) {
    const [h, c] = at[a][0] === 'H' ? [a, b] : at[b][0] === 'H' ? [b, a] : [-1, -1]
    if (h < 0) continue
    const nuevo = cuales(h, c)
    if (nuevo) {
      // alarga un poco el enlace para el átomo más grande
      const dx = at[h][1] - at[c][1], dy = at[h][2] - at[c][2]
      at[h] = [nuevo, at[c][1] + dx * 1.35, at[c][2] + dy * 1.35]
    }
  }
  return { at, en: m.en }
}
/** dibujo que se desvanece cuando no es su fase */
function Fase({ si, children }: { si: boolean; children: ReactNode }) {
  return <g style={{ transition: 'opacity 0.7s ease', opacity: si ? 1 : 0 }}>{children}</g>
}

/* ── Familia de alcoholes ───────────────────────────────────────────── */

const AL = ['metanol', 'etanol', 'isopropilico', 'etilenglicol', 'glicerina']
const MOL_AL: Mol[] = [
  construir([['C', 180, 150], ['O', 220, 150]], [[0, 1]]),
  construir([['C', 160, 150], ['C', 200, 150], ['O', 240, 150]], [[0, 1], [1, 2]]),
  construir([['C', 160, 160], ['C', 200, 160], ['C', 240, 160], ['O', 200, 118]], [[0, 1], [1, 2], [1, 3]]),
  construir([['O', 140, 150], ['C', 180, 150], ['C', 220, 150], ['O', 260, 150]], [[0, 1], [1, 2], [2, 3]]),
  construir([['C', 160, 160], ['C', 200, 160], ['C', 240, 160], ['O', 160, 118], ['O', 200, 202], ['O', 240, 118]], [[0, 1], [1, 2], [0, 3], [1, 4], [2, 5]]),
]
const OH_AL = [[1], [2], [3], [0, 3], [3, 4, 5]]
export function EscenaFamiliaAlcoholes({ fase }: { fase: string }) {
  const i = idx(AL, fase)
  return (
    <Lienzo etiqueta={`Alcoholes: ${fase}`}>
      {MOL_AL.map((m, k) => <Fase key={k} si={k === i}><g transform="translate(-10 0)"><Molecula mol={m} s={1.25} resalta={grupo(m, OH_AL[k])} /></g></Fase>)}
      <Tx x={200} y={34} t={['Metanol · CH₃OH', 'Etanol · C₂H₅OH', 'Alcohol isopropílico', 'Etilenglicol: 2 –OH', 'Glicerina: 3 –OH'][i]} s={16} c={AZUL} />
      <Tx x={200} y={262} t={['tóxico: puede causar ceguera', 'antiséptico y el de las bebidas', 'antiséptico al 70 %', 'anticongelante de los carros', 'cremas y jarabes'][i]} s={13} c={i === 0 ? ROJO : TINTA} />
      <Tx x={200} y={282} t="en amarillo, el grupo –OH" s={10} c="#8a7a20" />
    </Lienzo>
  )
}

/* ── 1-propanol y 2-propanol ────────────────────────────────────────── */

const PROP = ['1-propanol', '2-propanol']
const P1 = construir([['C', 130, 170], ['C', 175, 170], ['C', 220, 170], ['O', 265, 170]], [[0, 1], [1, 2], [2, 3]])
const P2 = construir([['C', 130, 170], ['C', 175, 170], ['C', 220, 170], ['O', 175, 125]], [[0, 1], [1, 2], [1, 3]])
export function EscenaPropanoles({ fase }: { fase: string }) {
  const i = idx(PROP, fase)
  return (
    <Lienzo etiqueta={`Propanoles: ${fase}`}>
      <Fase si={i === 0}><Molecula mol={P1} s={1.25} resalta={grupo(P1, [3])} /></Fase>
      <Fase si={i === 1}><Molecula mol={P2} s={1.25} resalta={grupo(P2, [3])} /></Fase>
      {[0, 1, 2].map((k) => <Tx key={k} x={130 + k * 45} y={235} t={`${k + 1}`} s={14} c={(i === 0 && k === 2) || (i === 1 && k === 1) ? ROJO : '#999'} />)}
      <Tx x={200} y={34} t="Mismo C₃H₈O, el –OH en otro lugar" s={15} />
      <Tx x={200} y={268} t={i === 0 ? '1-propanol: CH₃–CH₂–CH₂–OH (el –OH en la punta)' : '2-propanol: CH₃–CH(OH)–CH₃ (alcohol isopropílico)'} s={12} c={AZUL} />
      <Tx x={200} y={286} t="el número dice en qué carbono está el –OH" s={10} />
    </Lienzo>
  )
}

/* ── Alcohol, fenol y éter ──────────────────────────────────────────── */

const AFE = ['alcohol', 'fenol', 'eter']
const anillo = hexagono(180, 160, 34)
const FENOL = construir([...anillo.map(([x, y]) => ['C', x, y] as Atomo), ['O', 180, 84]], [[0, 1, 2], [1, 2], [2, 3, 2], [3, 4], [4, 5, 2], [5, 0], [0, 6]], 'hetero')
const ETANOL = construir([['C', 150, 160], ['C', 190, 160], ['O', 230, 160]], [[0, 1], [1, 2]])
const ETER = construir([['C', 110, 170], ['C', 150, 150], ['O', 190, 170], ['C', 230, 150], ['C', 270, 170]], [[0, 1], [1, 2], [2, 3], [3, 4]])
export function EscenaAlcoholFenolEter({ fase }: { fase: string }) {
  const i = idx(AFE, fase)
  return (
    <Lienzo etiqueta={`Alcohol, fenol y éter: ${fase}`}>
      <Fase si={i === 0}><Molecula mol={ETANOL} s={1.25} resalta={grupo(ETANOL, [2])} /></Fase>
      <Fase si={i === 1}><Molecula mol={FENOL} s={1.2} resalta={grupo(FENOL, [6])} /></Fase>
      <Fase si={i === 2}><Molecula mol={ETER} s={1.15} resalta={[2]} /></Fase>
      <Tx x={200} y={34} t={['Alcohol: –OH en una cadena', 'Fenol: –OH en el anillo', 'Éter: R–O–R′, sin –OH'][i]} s={16} c={AZUL} />
      <Tx x={200} y={262} t={['etanol', 'fenol, el antiséptico de Lister; timol y eugenol también', 'éter dietílico: anestesia desde 1846'][i]} s={12} />
      <Tx x={200} y={282} t={['', 'el fenol es algo ácido', 'volátil e inflamable'][i]} s={11} c={ROJO} />
    </Lienzo>
  )
}

/* ── Halogenuros ────────────────────────────────────────────────────── */

const HA = ['cloroformo', 'teflon', 'pvc', 'ddt', 'cfc']
const CLOROFORMO: Mol = construir([['C', 200, 150], ['Cl', 200, 100], ['Cl', 245, 175], ['Cl', 155, 175]], [[0, 1], [0, 2], [0, 3]])
const cadena4 = construir([['C', 110, 160], ['C', 170, 160], ['C', 230, 160], ['C', 290, 160]], [[0, 1], [1, 2], [2, 3]])
const TEFLON = cambiarH(cadena4, () => 'F')
const PVC = (() => { const usados = new Set<number>(); return cambiarH(cadena4, (_h, c) => (c % 2 === 0 && !usados.has(c) && usados.add(c) ? 'Cl' : null)) })()
const CFC: Mol = { at: [['C', 200, 155], ['Cl', 150, 155], ['Cl', 250, 155], ['F', 200, 112], ['F', 200, 198]], en: [[0, 1], [0, 2], [0, 3], [0, 4]] }
const r1 = hexagono(130, 175, 30), r2 = hexagono(270, 175, 30)
const DDT: Mol = construir(
  [...r1.map(([x, y]) => ['C', x, y] as Atomo), ...r2.map(([x, y]) => ['C', x, y] as Atomo), ['C', 200, 135], ['C', 200, 88], ['Cl', 200, 48], ['Cl', 160, 74], ['Cl', 240, 74], ['Cl', 130, 238], ['Cl', 270, 238]],
  [[0, 1, 2], [1, 2], [2, 3, 2], [3, 4], [4, 5, 2], [5, 0], [6, 7, 2], [7, 8], [8, 9, 2], [9, 10], [10, 11, 2], [11, 6], [1, 12], [11, 12], [12, 13], [13, 14], [13, 15], [13, 16], [3, 17], [9, 18]] as Enlace[],
  'no',
)
export function EscenaHalogenuros({ fase }: { fase: string }) {
  const i = idx(HA, fase)
  const mols = [CLOROFORMO, TEFLON, PVC, DDT, CFC]
  return (
    <Lienzo etiqueta={`Halogenuros: ${fase}`}>
      {mols.map((m, k) => <Fase key={k} si={k === i}><Molecula mol={m} s={k === 3 ? 0.95 : 1.15} /></Fase>)}
      <G si={i === 1 || i === 2}><Tx x={365} y={170} t="…" s={30} c="#999" /><Tx x={35} y={170} t="…" s={30} c="#999" /></G>
      <Tx x={200} y={30} t={['Cloroformo · CHCl₃', 'Teflón: carbono y flúor', 'PVC: cloro en la cadena', 'DDT', 'CFC (freón)'][i]} s={16} c={AZUL} />
      <Tx x={200} y={268} t={['anestesia antigua', 'sartenes antiadherentes', 'tubos de agua', 'insecticida que se acumula en las cadenas tróficas', 'neveras y aerosoles: dañan la capa de ozono'][i]} s={12} c={i >= 3 ? ROJO : TINTA} />
    </Lienzo>
  )
}

/* ── Propanal y propanona ───────────────────────────────────────────── */

const CB = ['propanal', 'propanona']
const PAL = construir([['C', 130, 175], ['C', 175, 175], ['C', 220, 175], ['O', 245, 132]], [[0, 1], [1, 2], [2, 3, 2]])
const PONA = construir([['C', 130, 175], ['C', 175, 175], ['C', 220, 175], ['O', 175, 128]], [[0, 1], [1, 2], [1, 3, 2]])
export function EscenaPropanalPropanona({ fase }: { fase: string }) {
  const i = idx(CB, fase)
  return (
    <Lienzo etiqueta={`Aldehído y cetona: ${fase}`}>
      <Fase si={i === 0}><Molecula mol={PAL} s={1.25} resalta={[2, 3]} /></Fase>
      <Fase si={i === 1}><Molecula mol={PONA} s={1.25} resalta={[1, 3]} /></Fase>
      <Tx x={200} y={34} t="Mismo C₃H₆O, el C=O en otro lugar" s={15} />
      <Tx x={200} y={262} t={i === 0 ? 'Propanal (aldehído): C=O en la punta → -al' : 'Propanona (cetona): C=O en medio → -ona'} s={13} c={AZUL} />
      <Tx x={200} y={282} t={i === 0 ? 'CH₃–CH₂–CHO' : 'CH₃–CO–CH₃: la acetona del quitaesmalte'} s={11} />
    </Lienzo>
  )
}

/* ── Ácidos carboxílicos de la casa ─────────────────────────────────── */

const AC = ['acetico', 'formico', 'lactico', 'butirico', 'se-suelta']
const ACETICO = construir([['C', 150, 165], ['C', 195, 165], ['O', 195, 120], ['O', 240, 165]], [[0, 1], [1, 2, 2], [1, 3]])
const FORMICO = construir([['C', 185, 165], ['O', 185, 120], ['O', 230, 165]], [[0, 1, 2], [0, 2]])
const LACTICO = construir([['C', 120, 170], ['C', 165, 170], ['O', 165, 215], ['C', 210, 170], ['O', 210, 125], ['O', 255, 170]], [[0, 1], [1, 2], [1, 3], [3, 4, 2], [3, 5]])
const BUTIRICO = construir([['C', 100, 175], ['C', 145, 175], ['C', 190, 175], ['C', 235, 175], ['O', 235, 130], ['O', 280, 175]], [[0, 1], [1, 2], [2, 3], [3, 4, 2], [3, 5]])
/** el H del –OH del ácido acético, aparte, para que se suelte */
const hAcido = ACETICO.en.map(([a, b]) => (a === 3 && ACETICO.at[b][0] === 'H' ? b : b === 3 && ACETICO.at[a][0] === 'H' ? a : -1)).find((k) => k >= 0) ?? -1
const ACETICO_SIN_H: Mol = { at: ACETICO.at.map((a, k) => (k === hAcido ? (['H', -100, -100] as Atomo) : a)), en: ACETICO.en.filter(([a, b]) => a !== hAcido && b !== hAcido) }
export function EscenaAcidosCasa({ fase }: { fase: string }) {
  const i = idx(AC, fase)
  const suelta = i === 4
  const hpos = hAcido >= 0 ? ACETICO.at[hAcido] : (['H', 270, 165] as Atomo)
  return (
    <Lienzo etiqueta={`Ácidos carboxílicos: ${fase}`} fondo={suelta ? '#e6f0f6' : '#f4f1ea'}>
      {i === 0 && <line x1={ACETICO.at[3][1]} y1={ACETICO.at[3][2]} x2={hpos[1]} y2={hpos[2]} stroke={TINTA} strokeWidth="2.9" />}
      <Fase si={i === 0 || suelta}><Molecula mol={ACETICO_SIN_H} s={1.2} resalta={suelta ? [] : grupo(ACETICO, [1, 2, 3])} /></Fase>
      {/* el H del –COOH que se suelta en el agua */}
      <g style={{ transition: 'transform 1.6s cubic-bezier(.45,.05,.25,1), opacity 0.7s', opacity: i === 0 || suelta ? 1 : 0, transform: suelta ? 'translate(70px, 40px)' : 'translate(0px, 0px)' }}>
        <circle cx={hpos[1]} cy={hpos[2]} r={8.4} fill="#fff" stroke={TINTA} strokeWidth="1.7" /><text x={hpos[1]} y={hpos[2] + 4} textAnchor="middle" fontSize="10" fontWeight="800">H</text>
        <G si={suelta}><text x={hpos[1] + 10} y={hpos[2] - 8} fontSize="14" fontWeight="800" fill={ROJO}>+</text></G>
      </g>
      <Fase si={i === 1}><Molecula mol={FORMICO} s={1.2} resalta={grupo(FORMICO, [0, 1, 2])} /></Fase>
      <Fase si={i === 2}><Molecula mol={LACTICO} s={1.1} resalta={grupo(LACTICO, [3, 4, 5])} /></Fase>
      <Fase si={i === 3}><Molecula mol={BUTIRICO} s={1.05} resalta={grupo(BUTIRICO, [3, 4, 5])} /></Fase>
      <G si={suelta}><Tx x={305} y={150} t="carga −: ion acetato" s={11} c={AZUL} /><Tx x={300} y={235} t="H⁺: lo que hace ácido al vinagre" s={11} c={ROJO} /></G>
      <Tx x={200} y={32} t={['Ácido acético: el vinagre', 'Ácido fórmico: la picadura de hormiga', 'Ácido láctico: kumis y leche agria', 'Ácido butírico: mantequilla rancia', 'En el agua, el ácido suelta su H⁺'][i]} s={15} c={AZUL} />
      <Tx x={200} y={280} t={suelta ? 'CH₃COOH ⇌ CH₃COO⁻ + H⁺ (el limón tiene ácido cítrico, con tres –COOH)' : 'en amarillo, el grupo carboxilo –COOH'} s={10.5} c="#8a7a20" />
    </Lienzo>
  )
}

/* ── Alcaloides ─────────────────────────────────────────────────────── */

const ALC = ['cafeina', 'teobromina', 'nicotina', 'quinina', 'morfina']
/** dibujo de esqueleto: anillo de 6 fusionado con uno de 5 (purina), con N, O y metilos */
function Purina({ x, y, metilN1 = true }: { x: number; y: number; metilN1?: boolean }) {
  const h = hexagono(x, y, 32)
  const A = h[1], B = h[2]
  const M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]
  const n = [1, 0]
  const p1 = [A[0] + n[0] * 30, A[1] - 6], p2 = [M[0] + n[0] * 48, M[1]], p3 = [B[0] + n[0] * 30, B[1] + 6]
  const L = (a: number[], b: number[], d = false) => <g><line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={TINTA} strokeWidth="3" />{d && <line x1={a[0] + 4} y1={a[1] + 4} x2={b[0] + 4} y2={b[1] + 4} stroke={TINTA} strokeWidth="2" opacity="0.8" />}</g>
  const N = (p: number[]) => <g><circle cx={p[0]} cy={p[1]} r="11" fill="#4a74c9" stroke={TINTA} /><text x={p[0]} y={p[1] + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">N</text></g>
  const O = (p: number[], q: number[]) => { const dx = p[0] - q[0], dy = p[1] - q[1], L2 = Math.hypot(dx, dy); const o = [p[0] + (dx / L2) * 32, p[1] + (dy / L2) * 32]; return <g><line x1={p[0]} y1={p[1]} x2={o[0]} y2={o[1]} stroke={TINTA} strokeWidth="3" /><line x1={p[0] + 4} y1={p[1]} x2={o[0] + 4} y2={o[1]} stroke={TINTA} strokeWidth="2" /><circle cx={o[0]} cy={o[1]} r="11" fill="#e2685c" stroke={TINTA} /><text x={o[0]} y={o[1] + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">O</text></g> }
  const Me = (p: number[], q: number[]) => { const dx = p[0] - q[0], dy = p[1] - q[1], L2 = Math.hypot(dx, dy); const o = [p[0] + (dx / L2) * 30, p[1] + (dy / L2) * 30]; return <g><line x1={p[0]} y1={p[1]} x2={o[0]} y2={o[1]} stroke={TINTA} strokeWidth="3" /><text x={o[0]} y={o[1] + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill={TINTA}>CH₃</text></g> }
  const c = [x, y]
  return (
    <g>
      {h.map((p, k) => <g key={k}>{L(p, h[(k + 1) % 6], k === 1)}</g>)}
      {L(A, p1)}{L(p1, p2, true)}{L(p2, p3)}{L(p3, B)}
      {O(h[0], c)}{O(h[4], c)}
      {metilN1 && Me(h[5], c)}
      {Me(h[3], c)}{Me(p1, [p2[0] - 20, p2[1]])}
      {N(h[5])}{N(h[3])}{N(p1)}{N(p3)}
      <G si={!metilN1}><text x={h[5][0] - 26} y={h[5][1] - 8} fontSize="11" fontWeight="800" fill={TINTA}>H</text></G>
    </g>
  )
}
function Nicotina() {
  const h = hexagono(150, 160, 32)
  const q = [h[1][0] + 40, h[1][1]]
  const pent = Array.from({ length: 5 }, (_, k) => { const a = Math.PI + (k * 2 * Math.PI) / 5; return [q[0] + 30 + 30 * Math.cos(a), q[1] + 30 * Math.sin(a)] })
  return (
    <g>
      {h.map((p, k) => <line key={k} x1={p[0]} y1={p[1]} x2={h[(k + 1) % 6][0]} y2={h[(k + 1) % 6][1]} stroke={TINTA} strokeWidth="3" />)}
      <line x1={h[1][0]} y1={h[1][1]} x2={pent[0][0]} y2={pent[0][1]} stroke={TINTA} strokeWidth="3" />
      {pent.map((p, k) => <line key={k} x1={p[0]} y1={p[1]} x2={pent[(k + 1) % 5][0]} y2={pent[(k + 1) % 5][1]} stroke={TINTA} strokeWidth="3" />)}
      <line x1={pent[1][0]} y1={pent[1][1]} x2={pent[1][0] - 10} y2={pent[1][1] - 34} stroke={TINTA} strokeWidth="3" /><text x={pent[1][0] - 12} y={pent[1][1] - 38} textAnchor="middle" fontSize="11" fontWeight="800">CH₃</text>
      {[h[4], pent[1]].map((p, k) => <g key={k}><circle cx={p[0]} cy={p[1]} r="11" fill="#4a74c9" stroke={TINTA} /><text x={p[0]} y={p[1] + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">N</text></g>)}
    </g>
  )
}
export function EscenaAlcaloides({ fase }: { fase: string }) {
  const i = idx(ALC, fase)
  const fuente: ReactNode[] = [
    <g key="c"><path d="M-22 -14 h44 l-6 34 h-32 z" fill="#fff" stroke={TINTA} strokeWidth="2" /><path d="M22 -6 q14 0 12 12 q-2 10 -14 8" fill="none" stroke={TINTA} strokeWidth="3" /><rect x="-18" y="-12" width="36" height="6" fill="#5a3a20" /></g>,
    <g key="t"><ellipse rx="18" ry="30" fill="#c8782e" stroke="#7a4a1a" strokeWidth="2" />{[-10, 0, 10].map((x) => <line key={x} x1={x} y1="-26" x2={x} y2="26" stroke="#7a4a1a" />)}</g>,
    <g key="n"><path d="M0 30 C-30 10 -24 -20 0 -32 C24 -20 30 10 0 30 Z" fill="#7a9a3a" stroke="#4a6a1a" strokeWidth="2" /><line x1="0" y1="30" x2="0" y2="-28" stroke="#4a6a1a" /></g>,
    <g key="q"><rect x="-10" y="-30" width="20" height="60" fill="#a8743a" stroke="#6a4a1a" /><path d="M-10 -12 h20 M-10 6 h20" stroke="#6a4a1a" /><circle cx="0" cy="-36" r="18" fill="#4f8f4f" /></g>,
    <g key="m"><line x1="0" y1="30" x2="0" y2="-6" stroke={VERDE} strokeWidth="3" />{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={Math.cos((a * Math.PI) / 180) * 12} cy={-18 + Math.sin((a * Math.PI) / 180) * 12} rx="11" ry="8" fill="#d84a5a" transform={`rotate(${a} ${Math.cos((a * Math.PI) / 180) * 12} ${-18 + Math.sin((a * Math.PI) / 180) * 12})`} />)}<circle cy="-18" r="6" fill="#3a3a3a" /></g>,
  ]
  return (
    <Lienzo etiqueta={`Alcaloides: ${fase}`}>
      <Fase si={i === 0}><Purina x={150} y={160} /></Fase>
      <Fase si={i === 1}><Purina x={150} y={160} metilN1={false} /></Fase>
      <Fase si={i === 2}><Nicotina /></Fase>
      <Fase si={i >= 3}><g transform="translate(160 160)"><circle r="56" fill="#e6eef6" stroke="#9ab" strokeDasharray="6 4" /><text y="-6" textAnchor="middle" fontSize="13" fontWeight="800" fill={TINTA}>molécula grande</text><text y="14" textAnchor="middle" fontSize="13" fontWeight="800" fill="#4a74c9">con nitrógeno</text></g></Fase>
      <g transform="translate(330 160) scale(1.4)">{fuente.map((f, k) => <G key={k} si={k === i}>{f}</G>)}</g>
      <Tx x={200} y={32} t={['Cafeína', 'Teobromina', 'Nicotina', 'Quinina', 'Morfina'][i]} s={17} c={AZUL} />
      <Tx x={200} y={268} t={['café, té y gaseosas de cola', 'cacao: como la cafeína, con un CH₃ menos', 'tabaco: muy adictiva', 'corteza de la quina: contra la malaria', 'amapola: analgésico, solo con control médico'][i]} s={12} c={i === 2 || i === 4 ? ROJO : TINTA} />
      <Tx x={200} y={286} t="los alcaloides tienen nitrógeno (N) y vienen de plantas" s={10} c="#4a74c9" />
    </Lienzo>
  )
}

/* ── Nitrilos ───────────────────────────────────────────────────────── */

const NI = ['acrilonitrilo', 'acetonitrilo', 'semillas']
const ACRILO = construir([['C', 120, 170], ['C', 165, 150], ['C', 210, 170], ['N', 255, 190]], [[0, 1, 2], [1, 2], [2, 3, 3]])
const ACETO = construir([['C', 150, 160], ['C', 195, 160], ['N', 240, 160]], [[0, 1], [1, 2, 3]])
export function EscenaNitrilos({ fase }: { fase: string }) {
  const i = idx(NI, fase)
  return (
    <Lienzo etiqueta={`Nitrilos: ${fase}`}>
      <Fase si={i === 0}><Molecula mol={ACRILO} s={1.2} resalta={[2, 3]} /><g transform="translate(330 160)"><path d="M-20 30 V-10 h-8 v-20 h8 v-6 h8 v6 h8 v-6 h8 v6 h8 v-6 h8 v26 l-6 40 z" fill="#4a74c9" stroke={TINTA} strokeWidth="1.5" /></g></Fase>
      <Fase si={i === 1}><Molecula mol={ACETO} s={1.2} resalta={[1, 2]} /><g transform="translate(330 160)"><path d="M-6 -30 h12 v14 l14 36 h-40 l14 -36 z" fill="#cfe6f3" stroke={TINTA} strokeWidth="1.5" /></g></Fase>
      <Fase si={i === 2}>
        <g transform="translate(130 170)"><ellipse rx="34" ry="24" fill="#a8743a" stroke="#6a4a1a" strokeWidth="2" /><path d="M-30 0 q30 -10 60 0" stroke="#6a4a1a" fill="none" /><Tx x={0} y={46} t="semilla de durazno" s={11} /></g>
        <g transform="translate(270 170)"><path d="M-40 10 q40 -40 80 -10 q-40 30 -80 10z" fill="#e8dcc0" stroke="#a08a5a" strokeWidth="2" /><Tx x={0} y={46} t="yuca amarga" s={11} /></g>
        {[130, 270].map((x, k) => <g key={x}><text x={x} y="120" textAnchor="middle" fontSize="13" fontWeight="800" fill={ROJO}>HCN</text><animateTransform attributeName="transform" type="translate" values="0 10;0 -20" dur="2.5s" begin={`-${k}s`} repeatCount="indefinite" /><animate attributeName="opacity" values="0;1;0" dur="2.5s" begin={`-${k}s`} repeatCount="indefinite" /></g>)}
      </Fase>
      <Tx x={200} y={32} t={['Acrilonitrilo', 'Acetonitrilo', 'Nitrilos en las plantas'][i]} s={17} c={AZUL} />
      <Tx x={200} y={262} t={['guantes de nitrilo y fibras acrílicas', 'solvente de laboratorio', 'la amigdalina puede soltar cianuro: la yuca amarga se cocina bien'][i]} s={12} c={i === 2 ? ROJO : TINTA} />
      <Tx x={200} y={282} t="el grupo nitrilo: –C≡N (triple enlace)" s={10.5} c="#8a7a20" />
    </Lienzo>
  )
}

/* ── Códigos de reciclaje de los plásticos ──────────────────────────── */

const PL = ['pet', 'pead', 'pvc', 'pebd', 'pp', 'ps']
export function EscenaCodigosPlastico({ fase }: { fase: string }) {
  const i = idx(PL, fase)
  const obj: ReactNode[] = [
    <g key="1"><rect x="-16" y="-34" width="32" height="70" rx="10" fill="#cfe6f3" stroke="#5a7a8a" strokeWidth="2" /><rect x="-7" y="-48" width="14" height="16" fill="#2f7fc1" /><rect x="-16" y="-8" width="32" height="18" fill="#c83a3a" /></g>,
    <g key="2"><rect x="-22" y="-30" width="44" height="64" rx="8" fill="#f0f0f0" stroke="#999" strokeWidth="2" /><rect x="-10" y="-42" width="20" height="14" rx="3" fill="#3f6fb8" /><rect x="-16" y="-8" width="32" height="20" fill="#9ac0e0" /></g>,
    <g key="3"><rect x="-50" y="-12" width="90" height="24" fill="#e8e8e8" stroke="#999" strokeWidth="2" /><rect x="40" y="-16" width="16" height="32" fill="#d8d8d8" stroke="#999" strokeWidth="2" /></g>,
    <g key="4"><path d="M-26 -24 h52 l-4 56 h-44 z M-14 -24 q14 -22 28 0" fill="#e6f0f7" stroke="#6a8a9a" strokeWidth="2" /></g>,
    <g key="5"><path d="M-30 -24 h60 l-8 54 h-44 z" fill="#e8c23a" stroke="#a8842a" strokeWidth="2" /><path d="M-30 -24 q30 -30 60 0" fill="none" stroke="#777" strokeWidth="2" /></g>,
    <g key="6"><rect x="-34" y="-20" width="68" height="40" rx="4" fill="#fafafa" stroke="#bbb" strokeWidth="2" />{Array.from({ length: 12 }, (_, k) => <circle key={k} cx={-26 + (k % 6) * 10} cy={-8 + Math.floor(k / 6) * 14} r="3" fill="none" stroke="#ddd" />)}</g>,
  ]
  return (
    <Lienzo etiqueta={`Códigos de los plásticos: ${fase}`}>
      {/* triángulo de flechas */}
      <g transform="translate(120 160)">
        {[0, 1, 2].map((k) => { const v = (n: number) => [56 * Math.cos(((-90 + n * 120) * Math.PI) / 180), 56 * Math.sin(((-90 + n * 120) * Math.PI) / 180)]; const a = v(k), b = v(k + 1); const p = [a[0] + (b[0] - a[0]) * 0.18, a[1] + (b[1] - a[1]) * 0.18], q = [a[0] + (b[0] - a[0]) * 0.82, a[1] + (b[1] - a[1]) * 0.82]; const ang = (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI; return <g key={k}><line x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={AZUL} strokeWidth="6" strokeLinecap="round" /><path d="M-10 -8 L2 0 L-10 8" fill="none" stroke={AZUL} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" transform={`translate(${q[0]} ${q[1]}) rotate(${ang})`} /></g> })}
        <text y="18" textAnchor="middle" fontSize="36" fontWeight="900" fill={AZUL}>{i + 1}</text>
        <text y="62" textAnchor="middle" fontSize="16" fontWeight="800" fill={TINTA}>{['PET', 'PEAD', 'PVC', 'PEBD', 'PP', 'PS'][i]}</text>
      </g>
      <g transform="translate(290 155) scale(1.5)">{obj.map((o, k) => <G key={k} si={k === i}>{o}</G>)}</g>
      <Tx x={200} y={32} t="El número dice de qué plástico está hecho" s={14} />
      <Tx x={290} y={240} t={['botellas de gaseosa', 'tarros de champú', 'tubos', 'bolsas', 'tapas y baldes', 'icopor'][i]} s={13} c={AZUL} />
    </Lienzo>
  )
}

/* ── Polímeros de adición y de condensación ─────────────────────────── */

const PO = ['adicion', 'condensacion']
export function EscenaPolimerizacion({ fase }: { fase: string }) {
  const i = idx(PO, fase)
  return (
    <Lienzo etiqueta={`Polimerización: ${fase}`}>
      <Fase si={i === 0}>
        {[0, 1, 2, 3].map((k) => {
          const x0 = 70 + k * 80
          return (
            <g key={k}>
              <g style={{ animation: 'junta-po 4s ease-in-out infinite', ['--dx' as string]: `${(1.5 - k) * 12}px` }}>
                <circle cx={x0} cy="150" r="13" fill={TINTA} /><circle cx={x0 + 36} cy="150" r="13" fill={TINTA} />
                <line x1={x0} y1="150" x2={x0 + 36} y2="150" stroke={TINTA} strokeWidth="4" />
                <line x1={x0} y1="141" x2={x0 + 36} y2="141" stroke={ROJO} strokeWidth="3" style={{ animation: 'abre-po 4s ease-in-out infinite' }} />
                {[[x0, 120], [x0, 180], [x0 + 36, 120], [x0 + 36, 180]].map(([x, y], n) => <g key={n}><line x1={x} y1="150" x2={x} y2={y} stroke={TINTA} strokeWidth="2" /><circle cx={x} cy={y} r="7" fill="#fff" stroke={TINTA} /></g>)}
              </g>
              {k < 3 && <line x1={x0 + 36} y1="150" x2={x0 + 80} y2="150" stroke={VERDE} strokeWidth="4" style={{ animation: 'enlace-po 4s ease-in-out infinite' }} />}
            </g>
          )
        })}
        <Tx x={200} y={232} t="se abren los dobles enlaces y los monómeros se unen" s={12} />
        <Tx x={200} y={252} t="no sobra nada: polietileno, PVC" s={12} c={AZUL} />
      </Fase>
      <Fase si={i === 1}>
        {[0, 1, 2].map((k) => {
          const x0 = 60 + k * 110
          return (
            <g key={k}>
              <rect x={x0} y="135" width="70" height="30" rx="8" fill={k % 2 ? '#7a9ac8' : '#c8a46a'} stroke={TINTA} />
              <Tx x={x0 + 35} y={154} t={k % 2 ? 'monómero B' : 'monómero A'} s={10} />
              {k < 2 && <g>
                <line x1={x0 + 70} y1="150" x2={x0 + 110} y2="150" stroke={VERDE} strokeWidth="4" style={{ animation: 'enlace-po 4s ease-in-out infinite' }} />
                <g style={{ animation: 'agua-po 4s ease-in-out infinite' }}><circle cx={x0 + 90} cy="150" r="9" fill="#e2685c" stroke={TINTA} /><circle cx={x0 + 80} cy="160" r="5" fill="#fff" stroke={TINTA} /><circle cx={x0 + 100} cy="160" r="5" fill="#fff" stroke={TINTA} /></g>
              </g>}
            </g>
          )
        })}
        <Tx x={200} y={232} t="cada unión suelta una molécula de agua" s={12} />
        <Tx x={200} y={252} t="PET, nailon" s={12} c={AZUL} />
      </Fase>
      <style>{'@keyframes junta-po { 0%,20% { transform: translateX(0) } 50%,100% { transform: translateX(var(--dx)) } } @keyframes abre-po { 0%,30% { opacity: 1 } 50%,100% { opacity: 0 } } @keyframes enlace-po { 0%,45% { opacity: 0 } 60%,100% { opacity: 1 } } @keyframes agua-po { 0%,40% { transform: translateY(0); opacity: 0 } 50% { opacity: 1 } 100% { transform: translateY(-80px); opacity: 0 } }'}</style>
      <Tx x={200} y={40} t={i === 0 ? 'Polímeros de adición' : 'Polímeros de condensación'} s={17} c={AZUL} />
    </Lienzo>
  )
}
