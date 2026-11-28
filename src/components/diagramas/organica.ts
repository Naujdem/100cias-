// Registro de los diagramas (Explora) y juegos de Química orgánica (Química área 5).
import type { ComponentType } from 'react'
import { JUEGOS_ORGANICA } from './JuegosOrganica.tsx'
import { perezoso } from '../../lib/perezoso.ts'

const ArmadorMoleculas = perezoso(() => import('./ArmadorMoleculas.tsx'))
const DetectorGrupos = perezoso(() => import('./DetectorGrupos.tsx'))
const ConstructorCadenas = perezoso(() => import('./ConstructorCadenas.tsx').then((m) => ({ default: m.ConstructorCadenas })))
const ConstructorAlcanos = perezoso(() => import('./ConstructorCadenas.tsx').then((m) => ({ default: m.ConstructorAlcanos })))
const FabricaOlores = perezoso(() => import('./FabricaOlores.tsx'))
const TorreDestilacion = perezoso(() => import('./TorreDestilacion.tsx'))

export const DIAGRAMAS_ORGANICA: Record<string, ComponentType> = {
  ...JUEGOS_ORGANICA,
  'armador-moleculas': ArmadorMoleculas,
  'detector-grupos': DetectorGrupos,
  'constructor-alcanos': ConstructorAlcanos,
  'constructor-cadenas': ConstructorCadenas,
  'fabrica-olores': FabricaOlores,
  'torre-destilacion': TorreDestilacion,
}
