// Registro de las escenas vivas que reemplazaron tarjetas con emojis (28 nov 2026). Se esparce en ESCENAS.
import type { ComponentType } from 'react'
import { perezoso } from '../../lib/perezoso.ts'

const A = (n: string) => perezoso(() => import('./EscenasAmbienteVivas.tsx').then((m) => ({ default: (m as unknown as Record<string, ComponentType<{ fase: string }>>)[n] })))

export const ESCENAS_VIVAS: Record<string, ComponentType<{ fase: string }>> = {
  'huella-hidrica': A('EscenaHuellaHidrica'),
  'viaje-atomo': A('EscenaViajeAtomo'),
  'tiempo-clima': A('EscenaTiempoClima'),
  'mitigar-adaptar': A('EscenaMitigarAdaptar'),
  'tipos-contaminantes': A('EscenaContaminantes'),
  degradacion: A('EscenaDegradacion'),
  'amenazas-colombia': A('EscenaAmenazasColombia'),
  'semaforo-volcan': A('EscenaSemaforoVolcan'),
  'antes-durante-despues': A('EscenaAntesDuranteDespues'),
  renovables: A('EscenaRenovables'),
  represa: A('EscenaRepresa'),
  'huella-ecologica': A('EscenaHuellaEcologica'),
  'las-r': A('EscenaLasR'),
  'economia-circular': A('EscenaEconomiaCircular'),
  'conservar-suelo': A('EscenaConservarSuelo'),
  'tres-patas': A('EscenaTresPatas'),
}
