// Registro de las escenas vivas que reemplazaron tarjetas con emojis (28 nov 2026). Se esparce en ESCENAS.
import type { ComponentType } from 'react'
import { perezoso } from '../../lib/perezoso.ts'

const A = (n: string) => perezoso(() => import('./EscenasAmbienteVivas.tsx').then((m) => ({ default: (m as unknown as Record<string, ComponentType<{ fase: string }>>)[n] })))

const B = (n: string) => perezoso(() => import('./EscenasCuerpoVivas.tsx').then((m) => ({ default: (m as unknown as Record<string, ComponentType<{ fase: string }>>)[n] })))

const C = (n: string) => perezoso(() => import('./EscenasQuimicaVivas.tsx').then((m) => ({ default: (m as unknown as Record<string, ComponentType<{ fase: string }>>)[n] })))
const D = (n: string) => perezoso(() => import('./EscenasOrganicaVivas.tsx').then((m) => ({ default: (m as unknown as Record<string, ComponentType<{ fase: string }>>)[n] })))

const E = (n: string) => perezoso(() => import('./EscenasReaccionesVivas.tsx').then((m) => ({ default: (m as unknown as Record<string, ComponentType<{ fase: string }>>)[n] })))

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
  'etiqueta-alimento': B('EscenaEtiqueta'),
  'prevenir-casa': B('EscenaPrevenir'),
  'plato-nutrientes': B('EscenaPlatoNutrientes'),
  'grande-pequeno': B('EscenaGrandePequeno'),
  crecer: B('EscenaCrecer'),
  'mensajes-cuerpo': B('EscenaMensajesCuerpo'),
  'barreras-cuerpo': B('EscenaBarreras'),
  'fallas-inmune': B('EscenaFallasInmune'),
  'barreras-reproductivas': B('EscenaBarrerasReproductivas'),
  'hardy-weinberg': B('EscenaHardyWeinberg'),
  'probabilidad-cruce': B('EscenaProbabilidadCruce'),
  'homogenea-heterogenea': C('EscenaTiposMezcla'),
  tyndall: C('EscenaTyndall'),
  'propiedades-especificas': C('EscenaPropiedades'),
  'quimica-casa': C('EscenaQuimicaCasa'),
  'pictogramas-frasco': C('EscenaPictogramas'),
  'metodo-cientifico': C('EscenaMetodo'),
  'beneficio-cafe': C('EscenaBeneficioCafe'),
  'enlace-coordinado': C('EscenaCoordinado'),
  'proteccion-radiacion': C('EscenaProteccionRadiacion'),
  'familias-tabla': C('EscenaFamiliasTabla'),
  'familia-alcoholes': D('EscenaFamiliaAlcoholes'),
  propanoles: D('EscenaPropanoles'),
  'alcohol-fenol-eter': D('EscenaAlcoholFenolEter'),
  halogenuros: D('EscenaHalogenuros'),
  'propanal-propanona': D('EscenaPropanalPropanona'),
  'acidos-casa': D('EscenaAcidosCasa'),
  alcaloides: D('EscenaAlcaloides'),
  nitrilos: D('EscenaNitrilos'),
  'codigos-plastico': D('EscenaCodigosPlastico'),
  polimerizacion: D('EscenaPolimerizacion'),
  'sal-acida': E('EscenaSalAcida'),
  'redox-alto-horno': E('EscenaRedoxAltoHorno'),
  'formula-empirica': E('EscenaFormulaEmpirica'),
  rendimiento: E('EscenaRendimiento'),
  'triangulo-richter': E('EscenaRichter'),
  'tres-nombres': E('EscenaTresNombres'),
  'oxido-peroxido': E('EscenaOxidoPeroxido'),
  'exo-endo': E('EscenaExoEndo'),
  'tres-porcentajes': E('EscenaTresPorcentajes'),
  equivalentes: E('EscenaEquivalentes'),
  'leer-k': E('EscenaLeerK'),
  'tres-leyes-gases': E('EscenaTresLeyesGases'),
}
