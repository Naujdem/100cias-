// Registro de las escenas de Química orgánica (Química área 5).
import type { ComponentType } from 'react'
import { perezoso } from '../../lib/perezoso.ts'

const EscenaWohler = perezoso(() => import('./EscenasCarbono.tsx').then((m) => ({ default: m.EscenaWohler })))
const EscenaCarbono = perezoso(() => import('./EscenasCarbono.tsx').then((m) => ({ default: m.EscenaCarbono })))
const EscenaFormulas = perezoso(() => import('./EscenasCarbono.tsx').then((m) => ({ default: m.EscenaFormulas })))
const EscenaHibridacion = perezoso(() => import('./EscenasCarbono.tsx').then((m) => ({ default: m.EscenaHibridacion })))
const EscenaGrupoIdea = perezoso(() => import('./EscenasGrupos.tsx').then((m) => ({ default: m.EscenaGrupoIdea })))
const EscenaGrupoMapa = perezoso(() => import('./EscenasGrupos.tsx').then((m) => ({ default: m.EscenaGrupoMapa })))
const EscenaAlcCocina = perezoso(() => import('./EscenasAlcanos.tsx').then((m) => ({ default: m.EscenaAlcCocina })))
const EscenaAlcRamificado = perezoso(() => import('./EscenasAlcanos.tsx').then((m) => ({ default: m.EscenaAlcRamificado })))
const EscenaAlcIsomeros = perezoso(() => import('./EscenasAlcanos.tsx').then((m) => ({ default: m.EscenaAlcIsomeros })))
const EscenaAlcCombustion = perezoso(() => import('./EscenasAlcanos.tsx').then((m) => ({ default: m.EscenaAlcCombustion })))
const EscenaAlqCotidiano = perezoso(() => import('./EscenasAlquenos.tsx').then((m) => ({ default: m.EscenaAlqCotidiano })))
const EscenaAlqCisTrans = perezoso(() => import('./EscenasAlquenos.tsx').then((m) => ({ default: m.EscenaAlqCisTrans })))
const EscenaAlqAdicion = perezoso(() => import('./EscenasAlquenos.tsx').then((m) => ({ default: m.EscenaAlqAdicion })))
const EscenaAlqPolimero = perezoso(() => import('./EscenasAlquenos.tsx').then((m) => ({ default: m.EscenaAlqPolimero })))
const EscenaAlqMecanismo = perezoso(() => import('./EscenasAlquenos.tsx').then((m) => ({ default: m.EscenaAlqMecanismo })))
const EscenaKekule = perezoso(() => import('./EscenasAromaticos.tsx').then((m) => ({ default: m.EscenaKekule })))
const EscenaOrtoMetaPara = perezoso(() => import('./EscenasAromaticos.tsx').then((m) => ({ default: m.EscenaOrtoMetaPara })))
const EscenaCfc = perezoso(() => import('./EscenasAromaticos.tsx').then((m) => ({ default: m.EscenaCfc })))
const EscenaGuarapo = perezoso(() => import('./EscenasAlcoholes.tsx').then((m) => ({ default: m.EscenaGuarapo })))
const EscenaTiposAlcohol = perezoso(() => import('./EscenasAlcoholes.tsx').then((m) => ({ default: m.EscenaTiposAlcohol })))
const EscenaCarbonilo = perezoso(() => import('./EscenasCarbonilos.tsx').then((m) => ({ default: m.EscenaCarbonilo })))
const EscenaJabon = perezoso(() => import('./EscenasCarbonilos.tsx').then((m) => ({ default: m.EscenaJabon })))
const EscenaAminas = perezoso(() => import('./EscenasNitrogenados.tsx').then((m) => ({ default: m.EscenaAminas })))
const EscenaAmidas = perezoso(() => import('./EscenasNitrogenados.tsx').then((m) => ({ default: m.EscenaAmidas })))
const EscenaPetroleoOrigen = perezoso(() => import('./EscenasPetroleo.tsx').then((m) => ({ default: m.EscenaPetroleoOrigen })))
const EscenaBiocombustibles = perezoso(() => import('./EscenasPetroleo.tsx').then((m) => ({ default: m.EscenaBiocombustibles })))

export const ESCENAS_ORGANICA: Record<string, ComponentType<{ fase: string }>> = {
  'org-wohler': EscenaWohler,
  'org-carbono': EscenaCarbono,
  'org-formulas': EscenaFormulas,
  'org-hibridacion': EscenaHibridacion,
  'gf-idea': EscenaGrupoIdea,
  'gf-mapa': EscenaGrupoMapa,
  'alc-cocina': EscenaAlcCocina,
  'alc-ramificado': EscenaAlcRamificado,
  'alc-isomeros': EscenaAlcIsomeros,
  'alc-combustion': EscenaAlcCombustion,
  'alq-cotidiano': EscenaAlqCotidiano,
  'alq-cis-trans': EscenaAlqCisTrans,
  'alq-adicion': EscenaAlqAdicion,
  'alq-mecanismo': EscenaAlqMecanismo,
  'alq-polimero': EscenaAlqPolimero,
  'aro-kekule': EscenaKekule,
  'aro-omp': EscenaOrtoMetaPara,
  'aro-cfc': EscenaCfc,
  'ol-guarapo': EscenaGuarapo,
  'ol-tipos': EscenaTiposAlcohol,
  'car-carbonilo': EscenaCarbonilo,
  'car-jabon': EscenaJabon,
  'nit-aminas': EscenaAminas,
  'nit-amidas': EscenaAmidas,
  'pet-origen': EscenaPetroleoOrigen,
  'pet-bio': EscenaBiocombustibles,
}
