import { createElement, type ComponentType } from 'react'

/** Escenas vivas: un dibujo que se transforma según la fase (`fase` = id de la fase en el JSON). */
import { ESCENAS_ORGANICA } from './organica.ts'
import { ESCENAS_VIVAS } from './vivas.ts'
import { perezoso } from '../../lib/perezoso.ts'

const EscenaMitosis = perezoso(() => import('./EscenaMitosis.tsx'))
const EscenaMeiosis = perezoso(() => import('./EscenaMeiosis.tsx'))
const EscenaZoomCelula = perezoso(() => import('./EscenaZoomCelula.tsx'))
const EscenaNiveles = perezoso(() => import('./EscenaNiveles.tsx'))
const EscenaCiclo = perezoso(() => import('./EscenaCiclo.tsx'))
const EscenaCitocinesis = perezoso(() => import('./EscenaCitocinesis.tsx'))
const EscenaAnimalVegetal = perezoso(() => import('./EscenaTransforma.tsx').then((m) => ({ default: m.EscenaAnimalVegetal })))
const EscenaProEu = perezoso(() => import('./EscenaTransforma.tsx').then((m) => ({ default: m.EscenaProEu })))
const EscenaEndosimbiosis = perezoso(() => import('./EscenaEnergia.tsx').then((m) => ({ default: m.EscenaEndosimbiosis })))
const EscenaRespiracion = perezoso(() => import('./EscenaEnergia.tsx').then((m) => ({ default: m.EscenaRespiracion })))
const EscenaMuerteCelular = perezoso(() => import('./EscenaVidaCelula.tsx').then((m) => ({ default: m.EscenaMuerteCelular })))
const EscenaDiferenciacion = perezoso(() => import('./EscenaVidaCelula.tsx').then((m) => ({ default: m.EscenaDiferenciacion })))
const EscenaFotosintesis = perezoso(() => import('./EscenaOrigenFoto.tsx').then((m) => ({ default: m.EscenaFotosintesis })))
const EscenaOrigen = perezoso(() => import('./EscenaOrigenFoto.tsx').then((m) => ({ default: m.EscenaOrigen })))
const EscenaUnicelulares = perezoso(() => import('./EscenasReproduccion.tsx').then((m) => ({ default: m.EscenaUnicelulares })))
const EscenaFlor = perezoso(() => import('./EscenasReproduccion.tsx').then((m) => ({ default: m.EscenaFlor })))
const EscenaAnimales = perezoso(() => import('./EscenasReproduccion.tsx').then((m) => ({ default: m.EscenaAnimales })))
const EscenaEsqueje = perezoso(() => import('./EscenasReproduccion.tsx').then((m) => ({ default: m.EscenaEsqueje })))
const EscenaPorPedazos = perezoso(() => import('./EscenasReproduccion.tsx').then((m) => ({ default: m.EscenaPorPedazos })))
const EscenaDesarrollo = perezoso(() => import('./EscenasReproduccion.tsx').then((m) => ({ default: m.EscenaDesarrollo })))
const EscenaMicroscopio = perezoso(() => import('./EscenasMicroscopio.tsx').then((m) => ({ default: m.EscenaMicroscopio })))
const EscenaAumento = perezoso(() => import('./EscenasMicroscopio.tsx').then((m) => ({ default: m.EscenaAumento })))
const EscenaOpticoElectronico = perezoso(() => import('./EscenasMicroscopio.tsx').then((m) => ({ default: m.EscenaOpticoElectronico })))
const EscenaMendel = perezoso(() => import('./EscenaMendel.tsx'))
const EscenaGriffith = perezoso(() => import('./EscenasGenetica.tsx').then((m) => ({ default: m.EscenaGriffith })))
const EscenaAvery = perezoso(() => import('./EscenasGenetica.tsx').then((m) => ({ default: m.EscenaAvery })))
const EscenaHersheyChase = perezoso(() => import('./EscenasGenetica.tsx').then((m) => ({ default: m.EscenaHersheyChase })))
const EscenaMiescher = perezoso(() => import('./EscenasGenetica.tsx').then((m) => ({ default: m.EscenaMiescher })))
const EscenaFoto51 = perezoso(() => import('./EscenasGenetica.tsx').then((m) => ({ default: m.EscenaFoto51 })))
const EscenaDobleHelice = perezoso(() => import('./EscenasGenetica.tsx').then((m) => ({ default: m.EscenaDobleHelice })))
const EscenaRedescubrimiento = perezoso(() => import('./EscenasGenetica.tsx').then((m) => ({ default: m.EscenaRedescubrimiento })))
const EscenaMorgan = perezoso(() => import('./EscenasGenetica.tsx').then((m) => ({ default: m.EscenaMorgan })))
const EscenaChargaff = perezoso(() => import('./EscenasGenetica.tsx').then((m) => ({ default: m.EscenaChargaff })))
const EscenaMeselson = perezoso(() => import('./EscenasGenetica.tsx').then((m) => ({ default: m.EscenaMeselson })))
const EscenaCodigo = perezoso(() => import('./EscenasGenetica.tsx').then((m) => ({ default: m.EscenaCodigo })))
const EscenaGenoma = perezoso(() => import('./EscenasGenetica.tsx').then((m) => ({ default: m.EscenaGenoma })))
const EscenaCrispr = perezoso(() => import('./EscenasGenetica.tsx').then((m) => ({ default: m.EscenaCrispr })))
const EscenaZoomAdn = perezoso(() => import('./EscenasAdn.tsx').then((m) => ({ default: m.EscenaZoomAdn })))
const EscenaNucleotido = perezoso(() => import('./EscenasAdn.tsx').then((m) => ({ default: m.EscenaNucleotido })))
const EscenaAdnArn = perezoso(() => import('./EscenasAdn.tsx').then((m) => ({ default: m.EscenaAdnArn })))
const EscenaEmpaquetamiento = perezoso(() => import('./EscenasAdn.tsx').then((m) => ({ default: m.EscenaEmpaquetamiento })))
const EscenaGen = perezoso(() => import('./EscenasAdn.tsx').then((m) => ({ default: m.EscenaGen })))
const EscenaParaQueCopiar = perezoso(() => import('./EscenasReplicacion.tsx').then((m) => ({ default: m.EscenaParaQueCopiar })))
const EscenaHorquilla = perezoso(() => import('./EscenasReplicacion.tsx').then((m) => ({ default: m.EscenaHorquilla })))
const EscenaModelos = perezoso(() => import('./EscenasReplicacion.tsx').then((m) => ({ default: m.EscenaModelos })))
const EscenaEnzimas = perezoso(() => import('./EscenasReplicacion.tsx').then((m) => ({ default: m.EscenaEnzimas })))
const EscenaErrores = perezoso(() => import('./EscenasReplicacion.tsx').then((m) => ({ default: m.EscenaErrores })))
const EscenaDogma = perezoso(() => import('./EscenasExpresion.tsx').then((m) => ({ default: m.EscenaDogma })))
const EscenaTranscripcion = perezoso(() => import('./EscenasExpresion.tsx').then((m) => ({ default: m.EscenaTranscripcion })))
const EscenaLecturaCodones = perezoso(() => import('./EscenasExpresion.tsx').then((m) => ({ default: m.EscenaLecturaCodones })))
const EscenaTraduccion = perezoso(() => import('./EscenasExpresion.tsx').then((m) => ({ default: m.EscenaTraduccion })))
const EscenaRegulacion = perezoso(() => import('./EscenasExpresion.tsx').then((m) => ({ default: m.EscenaRegulacion })))
const EscenaSplicing = perezoso(() => import('./EscenasExpresion.tsx').then((m) => ({ default: m.EscenaSplicing })))
const EscenaIncompleta = perezoso(() => import('./EscenasNoMendel.tsx').then((m) => ({ default: m.EscenaIncompleta })))
const EscenaCodominancia = perezoso(() => import('./EscenasNoMendel.tsx').then((m) => ({ default: m.EscenaCodominancia })))
const EscenaAbo = perezoso(() => import('./EscenasNoMendel.tsx').then((m) => ({ default: m.EscenaAbo })))
const EscenaLigada = perezoso(() => import('./EscenasNoMendel.tsx').then((m) => ({ default: m.EscenaLigada })))
const EscenaGenealogia = perezoso(() => import('./EscenasNoMendel.tsx').then((m) => ({ default: m.EscenaGenealogia })))
const EscenaPoligenica = perezoso(() => import('./EscenasNoMendel.tsx').then((m) => ({ default: m.EscenaPoligenica })))
const EscenaQueEsMutacion = perezoso(() => import('./EscenasMutaciones.tsx').then((m) => ({ default: m.EscenaQueEsMutacion })))
const EscenaPuntuales = perezoso(() => import('./EscenasMutaciones.tsx').then((m) => ({ default: m.EscenaPuntuales })))
const EscenaFalciforme = perezoso(() => import('./EscenasMutaciones.tsx').then((m) => ({ default: m.EscenaFalciforme })))
const EscenaNoDisyuncion = perezoso(() => import('./EscenasMutaciones.tsx').then((m) => ({ default: m.EscenaNoDisyuncion })))
const EscenaCromosomicas = perezoso(() => import('./EscenasMutaciones.tsx').then((m) => ({ default: m.EscenaCromosomicas })))
const EscenaVariacion = perezoso(() => import('./EscenasMutaciones.tsx').then((m) => ({ default: m.EscenaVariacion })))
const EscenaBiotecQue = perezoso(() => import('./EscenasBiotec.tsx').then((m) => ({ default: m.EscenaBiotecQue })))
const EscenaInsulina = perezoso(() => import('./EscenasBiotec.tsx').then((m) => ({ default: m.EscenaInsulina })))
const EscenaPcr = perezoso(() => import('./EscenasBiotec.tsx').then((m) => ({ default: m.EscenaPcr })))
const EscenaTransgenico = perezoso(() => import('./EscenasBiotec.tsx').then((m) => ({ default: m.EscenaTransgenico })))
const EscenaEdicion = perezoso(() => import('./EscenasBiotec.tsx').then((m) => ({ default: m.EscenaEdicion })))
const EscenaDebate = perezoso(() => import('./EscenasBiotec.tsx').then((m) => ({ default: m.EscenaDebate })))
const EscenaClonacion = perezoso(() => import('./EscenasBiotec.tsx').then((m) => ({ default: m.EscenaClonacion })))
const EscenaFiv = perezoso(() => import('./EscenasBiotec.tsx').then((m) => ({ default: m.EscenaFiv })))
const EscenaTerapiaGenica = perezoso(() => import('./EscenasBiotec.tsx').then((m) => ({ default: m.EscenaTerapiaGenica })))
const EscenaEcologiaQue = perezoso(() => import('./EscenasEcologia.tsx').then((m) => ({ default: m.EscenaEcologiaQue })))
const EscenaNivelesEcologicos = perezoso(() => import('./EscenasEcologia.tsx').then((m) => ({ default: m.EscenaNivelesEcologicos })))
const EscenaHabitatNicho = perezoso(() => import('./EscenasEcologia.tsx').then((m) => ({ default: m.EscenaHabitatNicho })))
const EscenaFactores = perezoso(() => import('./EscenasEcologia.tsx').then((m) => ({ default: m.EscenaFactores })))
const EscenaPisos = perezoso(() => import('./EscenasEcologia.tsx').then((m) => ({ default: m.EscenaPisos })))
const EscenaEcosistemasColombia = perezoso(() => import('./EscenasEcologia.tsx').then((m) => ({ default: m.EscenaEcosistemasColombia })))
const EscenaTolerancia = perezoso(() => import('./EscenasEcologia.tsx').then((m) => ({ default: m.EscenaTolerancia })))
const EscenaProductores = perezoso(() => import('./EscenasEnergia.tsx').then((m) => ({ default: m.EscenaProductores })))
const EscenaCadena = perezoso(() => import('./EscenasEnergia.tsx').then((m) => ({ default: m.EscenaCadena })))
const EscenaPiramide = perezoso(() => import('./EscenasEnergia.tsx').then((m) => ({ default: m.EscenaPiramide })))
const EscenaIntraespecificas = perezoso(() => import('./EscenasRelaciones.tsx').then((m) => ({ default: m.EscenaIntraespecificas })))
const EscenaDepredacion = perezoso(() => import('./EscenasRelaciones.tsx').then((m) => ({ default: m.EscenaDepredacion })))
const EscenaSimbiosis = perezoso(() => import('./EscenasRelaciones.tsx').then((m) => ({ default: m.EscenaSimbiosis })))
const EscenaDensidad = perezoso(() => import('./EscenasPoblaciones.tsx').then((m) => ({ default: m.EscenaDensidad })))
const EscenaCrecimiento = perezoso(() => import('./EscenasPoblaciones.tsx').then((m) => ({ default: m.EscenaCrecimiento })))
const EscenaDepredadorPresa = perezoso(() => import('./EscenasPoblaciones.tsx').then((m) => ({ default: m.EscenaDepredadorPresa })))
const EscenaSucesionPrimaria = perezoso(() => import('./EscenasSucesion.tsx').then((m) => ({ default: m.EscenaSucesionPrimaria })))
const EscenaSucesionSecundaria = perezoso(() => import('./EscenasSucesion.tsx').then((m) => ({ default: m.EscenaSucesionSecundaria })))
const EscenaPerturbaciones = perezoso(() => import('./EscenasSucesion.tsx').then((m) => ({ default: m.EscenaPerturbaciones })))
const EscenaBiodiversidadNiveles = perezoso(() => import('./EscenasBiodiversidad.tsx').then((m) => ({ default: m.EscenaBiodiversidadNiveles })))
const EscenaMegadiversa = perezoso(() => import('./EscenasBiodiversidad.tsx').then((m) => ({ default: m.EscenaMegadiversa })))
const EscenaAmenazas = perezoso(() => import('./EscenasBiodiversidad.tsx').then((m) => ({ default: m.EscenaAmenazas })))
const EscenaConservar = perezoso(() => import('./EscenasBiodiversidad.tsx').then((m) => ({ default: m.EscenaConservar })))
const EscenaLinneo = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaLinneo })))
const EscenaLamarck = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaLamarck })))
const EscenaCuvier = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaCuvier })))
const EscenaLyell = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaLyell })))
const EscenaBeagle = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaBeagle })))
const EscenaSeleccion = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaSeleccion })))
const EscenaSintesis = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaSintesis })))
const EscenaRitmos = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaRitmos })))
const EscenaFosil = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaFosil })))
const EscenaAnatomia = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaAnatomia })))
const EscenaEmbriones = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaEmbriones })))
const EscenaIslas = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaIslas })))
const EscenaMolecular = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaMolecular })))
const EscenaPolillas = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaPolillas })))
const EscenaMaiz = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaMaiz })))
const EscenaResistencia = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaResistencia })))
const EscenaTiposSeleccion = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaTiposSeleccion })))
const EscenaAdaptacion = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaAdaptacion })))
const EscenaFrailejon = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaFrailejon })))
const EscenaCactus = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaCactus })))
const EscenaMigracion = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaMigracion })))
const EscenaMimetismo = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaMimetismo })))
const EscenaAcervo = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaAcervo })))
const EscenaDeriva = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaDeriva })))
const EscenaFlujo = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaFlujo })))
const EscenaSexual = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaSexual })))
const EscenaEspecie = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaEspecie })))
const EscenaAlopatrica = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaAlopatrica })))
const EscenaPoliploidia = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaPoliploidia })))
const EscenaRadiacion = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaRadiacion })))
const EscenaCategorias = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaCategorias })))
const EscenaDominios = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaDominios })))
const EscenaCladograma = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaCladograma })))
const EscenaArbolVida = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaArbolVida })))
const EscenaOxigeno = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaOxigeno })))
const EscenaTierraFirme = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaTierraFirme })))
const EscenaExtinciones = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaExtinciones })))
const EscenaFosilesColombia = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaFosilesColombia })))
const EscenaHomininos = perezoso(() => import('./EscenasEvolucion.tsx').then((m) => ({ default: m.EscenaHomininos })))
const EscenaTerritorio = perezoso(() => import('./EscenasTerritorio.tsx').then((m) => ({ default: m.EscenaTerritorio })))
const EscenaCalendario = perezoso(() => import('./EscenasTerritorio.tsx').then((m) => ({ default: m.EscenaCalendario })))
const EscenaPolicultivo = perezoso(() => import('./EscenasTerritorio.tsx').then((m) => ({ default: m.EscenaPolicultivo })))
const EscenaDialogo = perezoso(() => import('./EscenasTerritorio.tsx').then((m) => ({ default: m.EscenaDialogo })))
const EscenaAguaPlaneta = perezoso(() => import('./EscenasAgua.tsx').then((m) => ({ default: m.EscenaAguaPlaneta })))
const EscenaCuenca = perezoso(() => import('./EscenasAgua.tsx').then((m) => ({ default: m.EscenaCuenca })))
const EscenaParamoEsponja = perezoso(() => import('./EscenasAgua.tsx').then((m) => ({ default: m.EscenaParamoEsponja })))
const EscenaSaludPlato = perezoso(() => import('./EscenasSalud.tsx').then((m) => ({ default: m.EscenaSaludPlato })))
const EscenaSaludSueno = perezoso(() => import('./EscenasSalud.tsx').then((m) => ({ default: m.EscenaSaludSueno })))
const EscenaRepSistemas = perezoso(() => import('./EscenasSalud.tsx').then((m) => ({ default: m.EscenaRepSistemas })))
const EscenaRepFecundacion = perezoso(() => import('./EscenasSalud.tsx').then((m) => ({ default: m.EscenaRepFecundacion })))
const EscenaRepCiclo = perezoso(() => import('./EscenasSalud.tsx').then((m) => ({ default: m.EscenaRepCiclo })))
const EscenaRepEmbarazo = perezoso(() => import('./EscenasSalud.tsx').then((m) => ({ default: m.EscenaRepEmbarazo })))
const EscenaLocEsqueleto = perezoso(() => import('./EscenasLocomotor.tsx').then((m) => ({ default: m.EscenaLocEsqueleto })))
const EscenaLocHueso = perezoso(() => import('./EscenasLocomotor.tsx').then((m) => ({ default: m.EscenaLocHueso })))
const EscenaLocArticulaciones = perezoso(() => import('./EscenasLocomotor.tsx').then((m) => ({ default: m.EscenaLocArticulaciones })))
const EscenaLocAntagonistas = perezoso(() => import('./EscenasLocomotor.tsx').then((m) => ({ default: m.EscenaLocAntagonistas })))
const EscenaLocSarcomero = perezoso(() => import('./EscenasLocomotor.tsx').then((m) => ({ default: m.EscenaLocSarcomero })))
const EscenaEndHormona = perezoso(() => import('./EscenasEndocrino.tsx').then((m) => ({ default: m.EscenaEndHormona })))
const EscenaEndGlandulas = perezoso(() => import('./EscenasEndocrino.tsx').then((m) => ({ default: m.EscenaEndGlandulas })))
const EscenaEndDiabetes = perezoso(() => import('./EscenasEndocrino.tsx').then((m) => ({ default: m.EscenaEndDiabetes })))
const EscenaEndEstres = perezoso(() => import('./EscenasEndocrino.tsx').then((m) => ({ default: m.EscenaEndEstres })))
const EscenaNerMapa = perezoso(() => import('./EscenasNervioso.tsx').then((m) => ({ default: m.EscenaNerMapa })))
const EscenaNerNeurona = perezoso(() => import('./EscenasNervioso.tsx').then((m) => ({ default: m.EscenaNerNeurona })))
const EscenaNerSinapsis = perezoso(() => import('./EscenasNervioso.tsx').then((m) => ({ default: m.EscenaNerSinapsis })))
const EscenaNerReflejo = perezoso(() => import('./EscenasNervioso.tsx').then((m) => ({ default: m.EscenaNerReflejo })))
const EscenaNerEncefalo = perezoso(() => import('./EscenasNervioso.tsx').then((m) => ({ default: m.EscenaNerEncefalo })))
const EscenaInmLineas = perezoso(() => import('./EscenasInmune.tsx').then((m) => ({ default: m.EscenaInmLineas })))
const EscenaInmFagocito = perezoso(() => import('./EscenasInmune.tsx').then((m) => ({ default: m.EscenaInmFagocito })))
const EscenaInmAnticuerpos = perezoso(() => import('./EscenasInmune.tsx').then((m) => ({ default: m.EscenaInmAnticuerpos })))
const EscenaInmVacuna = perezoso(() => import('./EscenasInmune.tsx').then((m) => ({ default: m.EscenaInmVacuna })))
const EscenaExcOrganos = perezoso(() => import('./EscenasExcrecion.tsx').then((m) => ({ default: m.EscenaExcOrganos })))
const EscenaExcUrinario = perezoso(() => import('./EscenasExcrecion.tsx').then((m) => ({ default: m.EscenaExcUrinario })))
const EscenaExcNefrona = perezoso(() => import('./EscenasExcrecion.tsx').then((m) => ({ default: m.EscenaExcNefrona })))
const EscenaExcPeces = perezoso(() => import('./EscenasExcrecion.tsx').then((m) => ({ default: m.EscenaExcPeces })))
const EscenaRespVentilacion = perezoso(() => import('./EscenasCirculacion.tsx').then((m) => ({ default: m.EscenaRespVentilacion })))
const EscenaRespAlveolo = perezoso(() => import('./EscenasCirculacion.tsx').then((m) => ({ default: m.EscenaRespAlveolo })))
const EscenaCircCorazon = perezoso(() => import('./EscenasCirculacion.tsx').then((m) => ({ default: m.EscenaCircCorazon })))
const EscenaCircDoble = perezoso(() => import('./EscenasCirculacion.tsx').then((m) => ({ default: m.EscenaCircDoble })))
const EscenaCircSangre = perezoso(() => import('./EscenasCirculacion.tsx').then((m) => ({ default: m.EscenaCircSangre })))
const EscenaRespAnimales = perezoso(() => import('./EscenasCirculacion.tsx').then((m) => ({ default: m.EscenaRespAnimales })))
const EscenaDigRecorrido = perezoso(() => import('./EscenasDigestion.tsx').then((m) => ({ default: m.EscenaDigRecorrido })))
const EscenaDigEnzimas = perezoso(() => import('./EscenasDigestion.tsx').then((m) => ({ default: m.EscenaDigEnzimas })))
const EscenaDigAbsorcion = perezoso(() => import('./EscenasDigestion.tsx').then((m) => ({ default: m.EscenaDigAbsorcion })))
const EscenaDigAnimales = perezoso(() => import('./EscenasDigestion.tsx').then((m) => ({ default: m.EscenaDigAnimales })))
const EscenaHomeoEquilibrio = perezoso(() => import('./EscenasHomeostasis.tsx').then((m) => ({ default: m.EscenaHomeoEquilibrio })))
const EscenaHomeoAsa = perezoso(() => import('./EscenasHomeostasis.tsx').then((m) => ({ default: m.EscenaHomeoAsa })))
const EscenaHomeoTemperatura = perezoso(() => import('./EscenasHomeostasis.tsx').then((m) => ({ default: m.EscenaHomeoTemperatura })))
const EscenaHomeoAgua = perezoso(() => import('./EscenasHomeostasis.tsx').then((m) => ({ default: m.EscenaHomeoAgua })))
const EscenaHomeoGlucosa = perezoso(() => import('./EscenasHomeostasis.tsx').then((m) => ({ default: m.EscenaHomeoGlucosa })))
const EscenaHomeoSistemas = perezoso(() => import('./EscenasHomeostasis.tsx').then((m) => ({ default: m.EscenaHomeoSistemas })))
const EscenaFormacionSuelo = perezoso(() => import('./EscenasSuelo.tsx').then((m) => ({ default: m.EscenaFormacionSuelo })))
const EscenaErosion = perezoso(() => import('./EscenasSuelo.tsx').then((m) => ({ default: m.EscenaErosion })))
const EscenaDeforestacion = perezoso(() => import('./EscenasSuelo.tsx').then((m) => ({ default: m.EscenaDeforestacion })))
const EscenaInvernadero = perezoso(() => import('./EscenasClima.tsx').then((m) => ({ default: m.EscenaInvernadero })))
const EscenaGlaciares = perezoso(() => import('./EscenasClima.tsx').then((m) => ({ default: m.EscenaGlaciares })))
const EscenaEnos = perezoso(() => import('./EscenasClima.tsx').then((m) => ({ default: m.EscenaEnos })))
const EscenaAireContaminado = perezoso(() => import('./EscenasContaminacion.tsx').then((m) => ({ default: m.EscenaAireContaminado })))
const EscenaBiomagnificacion = perezoso(() => import('./EscenasContaminacion.tsx').then((m) => ({ default: m.EscenaBiomagnificacion })))
const EscenaEutrofizacion = perezoso(() => import('./EscenasContaminacion.tsx').then((m) => ({ default: m.EscenaEutrofizacion })))
const EscenaHidroelectrica = perezoso(() => import('./EscenasEnergia2.tsx').then((m) => ({ default: m.EscenaHidroelectrica })))
const EscenaViajeBasura = perezoso(() => import('./EscenasResiduos.tsx').then((m) => ({ default: m.EscenaViajeBasura })))
const EscenaCompostaje = perezoso(() => import('./EscenasResiduos.tsx').then((m) => ({ default: m.EscenaCompostaje })))
const EscenaMateriaZoom = perezoso(() => import('./EscenasQueEsQuimica.tsx').then((m) => ({ default: m.EscenaMateriaZoom })))
const EscenaCafeQuimica = perezoso(() => import('./EscenasQueEsQuimica.tsx').then((m) => ({ default: m.EscenaCafeQuimica })))
const EscenaMedirMateria = perezoso(() => import('./EscenasPropiedades.tsx').then((m) => ({ default: m.EscenaMedirMateria })))
const EscenaColumnaDensidad = perezoso(() => import('./EscenasPropiedades.tsx').then((m) => ({ default: m.EscenaColumnaDensidad })))
const EscenaHervirAltura = perezoso(() => import('./EscenasPropiedades.tsx').then((m) => ({ default: m.EscenaHervirAltura })))
const EscenaCicloEstados = perezoso(() => import('./EscenasEstados.tsx').then((m) => ({ default: m.EscenaCicloEstados })))
const EscenaCurvaCalentamiento = perezoso(() => import('./EscenasEstados.tsx').then((m) => ({ default: m.EscenaCurvaCalentamiento })))
const EscenaPapelCambios = perezoso(() => import('./EscenasCambios.tsx').then((m) => ({ default: m.EscenaPapelCambios })))
const EscenaSenalesQuimicas = perezoso(() => import('./EscenasCambios.tsx').then((m) => ({ default: m.EscenaSenalesQuimicas })))
const EscenaMacheteOxido = perezoso(() => import('./EscenasCambios.tsx').then((m) => ({ default: m.EscenaMacheteOxido })))
const EscenaParticulasClasificacion = perezoso(() => import('./EscenasClasificacion.tsx').then((m) => ({ default: m.EscenaParticulasClasificacion })))
const EscenaSepararMezclas = perezoso(() => import('./EscenasSeparacion.tsx').then((m) => ({ default: m.EscenaSepararMezclas })))
const EscenaDescubrimiento = perezoso(() => import('./EscenasRadiactividad.tsx').then((m) => ({ default: m.EscenaDescubrimiento })))
const EscenaTiposRadiacion = perezoso(() => import('./EscenasRadiactividad.tsx').then((m) => ({ default: m.EscenaTiposRadiacion })))
const EscenaFision = perezoso(() => import('./EscenasRadiactividad.tsx').then((m) => ({ default: m.EscenaFision })))
const EscenaOxIdea = perezoso(() => import('./EscenasOxidacion.tsx').then((m) => ({ default: m.EscenaOxIdea })))
const EscenaOxTabla = perezoso(() => import('./EscenasOxidacion.tsx').then((m) => ({ default: m.EscenaOxTabla })))
const EscenaOxCalculo = perezoso(() => import('./EscenasOxidacion.tsx').then((m) => ({ default: m.EscenaOxCalculo })))
const EscenaOxIon = perezoso(() => import('./EscenasOxidacion.tsx').then((m) => ({ default: m.EscenaOxIon })))
const EscenaNomMapa = perezoso(() => import('./EscenasNomenclatura.tsx').then((m) => ({ default: m.EscenaNomMapa })))
const EscenaNomCruce = perezoso(() => import('./EscenasNomenclatura.tsx').then((m) => ({ default: m.EscenaNomCruce })))
const EscenaNomHidroxido = perezoso(() => import('./EscenasNomenclatura.tsx').then((m) => ({ default: m.EscenaNomHidroxido })))
const EscenaHidracido = perezoso(() => import('./EscenasAcidosSales.tsx').then((m) => ({ default: m.EscenaHidracido })))
const EscenaOxacido = perezoso(() => import('./EscenasAcidosSales.tsx').then((m) => ({ default: m.EscenaOxacido })))
const EscenaAniones = perezoso(() => import('./EscenasAcidosSales.tsx').then((m) => ({ default: m.EscenaAniones })))
const EscenaSal = perezoso(() => import('./EscenasAcidosSales.tsx').then((m) => ({ default: m.EscenaSal })))
const EscenaEcuacion = perezoso(() => import('./EscenasReacciones.tsx').then((m) => ({ default: m.EscenaEcuacion })))
const EscenaTiposReaccion = perezoso(() => import('./EscenasReacciones.tsx').then((m) => ({ default: m.EscenaTiposReaccion })))
const EscenaCombustion = perezoso(() => import('./EscenasReacciones.tsx').then((m) => ({ default: m.EscenaCombustion })))
const EscenaConservacion = perezoso(() => import('./EscenasBalanceo.tsx').then((m) => ({ default: m.EscenaConservacion })))
const EscenaTanteo = perezoso(() => import('./EscenasBalanceo.tsx').then((m) => ({ default: m.EscenaTanteo })))
const EscenaRedox = perezoso(() => import('./EscenasBalanceo.tsx').then((m) => ({ default: m.EscenaRedox })))
const EscenaLavoisier = perezoso(() => import('./EscenasLeyes.tsx').then((m) => ({ default: m.EscenaLavoisier })))
const EscenaProust = perezoso(() => import('./EscenasLeyes.tsx').then((m) => ({ default: m.EscenaProust })))
const EscenaDaltonLeyes = perezoso(() => import('./EscenasLeyes.tsx').then((m) => ({ default: m.EscenaDalton })))
const EscenaGasParticulas = perezoso(() => import('./EscenasGases.tsx').then((m) => ({ default: m.EscenaGasParticulas })))
const EscenaGasVariables = perezoso(() => import('./EscenasGases.tsx').then((m) => ({ default: m.EscenaGasVariables })))
const EscenaKelvin = perezoso(() => import('./EscenasGases.tsx').then((m) => ({ default: m.EscenaKelvin })))
const EscenaTorricelli = perezoso(() => import('./EscenasGases.tsx').then((m) => ({ default: m.EscenaTorricelli })))
const EscenaPresionAltura = perezoso(() => import('./EscenasGases.tsx').then((m) => ({ default: m.EscenaPresionAltura })))
const EscenaBoyle = perezoso(() => import('./EscenasLeyesGases.tsx').then((m) => ({ default: m.EscenaBoyle })))
const EscenaCharles = perezoso(() => import('./EscenasLeyesGases.tsx').then((m) => ({ default: m.EscenaCharles })))
const EscenaGayLussac = perezoso(() => import('./EscenasLeyesGases.tsx').then((m) => ({ default: m.EscenaGayLussac })))
const EscenaAvogadro = perezoso(() => import('./EscenasLeyesGases.tsx').then((m) => ({ default: m.EscenaAvogadro })))
const EscenaDaltonGraham = perezoso(() => import('./EscenasLeyesGases.tsx').then((m) => ({ default: m.EscenaDaltonGraham })))
const EscenaAguaPuentes = perezoso(() => import('./EscenasAgua2.tsx').then((m) => ({ default: m.EscenaAguaPuentes })))
const EscenaTensionSuperficial = perezoso(() => import('./EscenasAgua2.tsx').then((m) => ({ default: m.EscenaTensionSuperficial })))
const EscenaCalorEspecifico = perezoso(() => import('./EscenasAgua2.tsx').then((m) => ({ default: m.EscenaCalorEspecifico })))
const EscenaHieloFlota = perezoso(() => import('./EscenasAgua2.tsx').then((m) => ({ default: m.EscenaHieloFlota })))
const EscenaPresionVapor = perezoso(() => import('./EscenasAgua2.tsx').then((m) => ({ default: m.EscenaPresionVapor })))
const EscenaSolidos = perezoso(() => import('./EscenasAgua2.tsx').then((m) => ({ default: m.EscenaSolidos })))
const EscenaDisolver = perezoso(() => import('./EscenasSoluciones.tsx').then((m) => ({ default: m.EscenaDisolver })))
const EscenaSaturacion = perezoso(() => import('./EscenasSoluciones.tsx').then((m) => ({ default: m.EscenaSaturacion })))
const EscenaFactoresSolubilidad = perezoso(() => import('./EscenasSoluciones.tsx').then((m) => ({ default: m.EscenaFactoresSolubilidad })))
const EscenaCurvasSolubilidad = perezoso(() => import('./EscenasSoluciones.tsx').then((m) => ({ default: m.EscenaCurvasSolubilidad })))
const EscenaTiposMezcla = perezoso(() => import('./EscenasSoluciones.tsx').then((m) => ({ default: m.EscenaTiposMezcla })))
const EscenaConcentracionColor = perezoso(() => import('./EscenasConcentracion.tsx').then((m) => ({ default: m.EscenaConcentracionColor })))
const EscenaPpm = perezoso(() => import('./EscenasConcentracion.tsx').then((m) => ({ default: m.EscenaPpm })))
const EscenaPrepararMolar = perezoso(() => import('./EscenasConcentracion.tsx').then((m) => ({ default: m.EscenaPrepararMolar })))
const EscenaDilucion = perezoso(() => import('./EscenasConcentracion.tsx').then((m) => ({ default: m.EscenaDilucion })))
const EscenaEtiquetas = perezoso(() => import('./EscenasConcentracion.tsx').then((m) => ({ default: m.EscenaEtiquetas })))
const EscenaVelocidadReaccion = perezoso(() => import('./EscenasCinetica.tsx').then((m) => ({ default: m.EscenaVelocidadReaccion })))
const EscenaFactoresVelocidad = perezoso(() => import('./EscenasCinetica.tsx').then((m) => ({ default: m.EscenaFactoresVelocidad })))
const EscenaColisiones = perezoso(() => import('./EscenasCinetica.tsx').then((m) => ({ default: m.EscenaColisiones })))
const EscenaEnergiaActivacion = perezoso(() => import('./EscenasCinetica.tsx').then((m) => ({ default: m.EscenaEnergiaActivacion })))
const EscenaConservarAlimentos = perezoso(() => import('./EscenasCinetica.tsx').then((m) => ({ default: m.EscenaConservarAlimentos })))
const EscenaIdaVuelta = perezoso(() => import('./EscenasEquilibrio.tsx').then((m) => ({ default: m.EscenaIdaVuelta })))
const EscenaEquilibrioDinamico = perezoso(() => import('./EscenasEquilibrio.tsx').then((m) => ({ default: m.EscenaEquilibrioDinamico })))
const EscenaLeChatelier = perezoso(() => import('./EscenasEquilibrio.tsx').then((m) => ({ default: m.EscenaLeChatelier })))
const EscenaEquilibrioNaturaleza = perezoso(() => import('./EscenasEquilibrio.tsx').then((m) => ({ default: m.EscenaEquilibrioNaturaleza })))
const EscenaAcidoBase = perezoso(() => import('./EscenasAcidosBases.tsx').then((m) => ({ default: m.EscenaAcidoBase })))
const EscenaRepolloIndicador = perezoso(() => import('./EscenasAcidosBases.tsx').then((m) => ({ default: m.EscenaRepolloIndicador })))
const EscenaSueloPh = perezoso(() => import('./EscenasAcidosBases.tsx').then((m) => ({ default: m.EscenaSueloPh })))
const EscenaFuerteDebil = perezoso(() => import('./EscenasAcidosBases.tsx').then((m) => ({ default: m.EscenaFuerteDebil })))
const EscenaTitulacion = perezoso(() => import('./EscenasAcidosBases.tsx').then((m) => ({ default: m.EscenaTitulacion })))
const EscenaRaoult = perezoso(() => import('./EscenasColigativas.tsx').then((m) => ({ default: m.EscenaRaoult })))
const EscenaEbullicionCongelacion = perezoso(() => import('./EscenasColigativas.tsx').then((m) => ({ default: m.EscenaEbullicionCongelacion })))
const EscenaOsmosisU = perezoso(() => import('./EscenasColigativas.tsx').then((m) => ({ default: m.EscenaOsmosisU })))
const EscenaMolContar = perezoso(() => import('./EscenasMol.tsx').then((m) => ({ default: m.EscenaMolContar })))
const EscenaMasaMolar = perezoso(() => import('./EscenasMol.tsx').then((m) => ({ default: m.EscenaMasaMolar })))
const EscenaCaminoMol = perezoso(() => import('./EscenasMol.tsx').then((m) => ({ default: m.EscenaCaminoMol })))
const EscenaReceta = perezoso(() => import('./EscenasEstequiometria.tsx').then((m) => ({ default: m.EscenaReceta })))
const EscenaMasaMasa = perezoso(() => import('./EscenasEstequiometria.tsx').then((m) => ({ default: m.EscenaMasaMasa })))
const EscenaLimite = perezoso(() => import('./EscenasEstequiometria.tsx').then((m) => ({ default: m.EscenaLimite })))
const EscenaIntra = perezoso(() => import('./EscenasFuerzas.tsx').then((m) => ({ default: m.EscenaIntra })))
const EscenaPolaridad = perezoso(() => import('./EscenasFuerzas.tsx').then((m) => ({ default: m.EscenaPolaridad })))
const EscenaFuerzas = perezoso(() => import('./EscenasFuerzas.tsx').then((m) => ({ default: m.EscenaFuerzas })))
const EscenaSoluble = perezoso(() => import('./EscenasFuerzas.tsx').then((m) => ({ default: m.EscenaSoluble })))
const EscenaOcteto = perezoso(() => import('./EscenasEnlace.tsx').then((m) => ({ default: m.EscenaOcteto })))
const EscenaIonico = perezoso(() => import('./EscenasEnlace.tsx').then((m) => ({ default: m.EscenaIonico })))
const EscenaCovalente = perezoso(() => import('./EscenasEnlace.tsx').then((m) => ({ default: m.EscenaCovalente })))
const EscenaEnlaceMetalico = perezoso(() => import('./EscenasEnlace.tsx').then((m) => ({ default: m.EscenaEnlaceMetalico })))
const EscenaHistoriaTabla = perezoso(() => import('./EscenasTabla.tsx').then((m) => ({ default: m.EscenaHistoriaTabla })))
const EscenaEstructuraTabla = perezoso(() => import('./EscenasTabla.tsx').then((m) => ({ default: m.EscenaEstructuraTabla })))
const EscenaMetales = perezoso(() => import('./EscenasTabla.tsx').then((m) => ({ default: m.EscenaMetales })))
const EscenaRadio = perezoso(() => import('./EscenasTabla.tsx').then((m) => ({ default: m.EscenaRadio })))
const EscenaIonizacion = perezoso(() => import('./EscenasTabla.tsx').then((m) => ({ default: m.EscenaIonizacion })))
const EscenaElectronegatividad = perezoso(() => import('./EscenasTabla.tsx').then((m) => ({ default: m.EscenaElectronegatividad })))
const EscenaCaracterMetalico = perezoso(() => import('./EscenasTabla.tsx').then((m) => ({ default: m.EscenaCaracterMetalico })))
const EscenaDemocrito = perezoso(() => import('./EscenasAtomo.tsx').then((m) => ({ default: m.EscenaDemocrito })))
const EscenaDalton = perezoso(() => import('./EscenasAtomo.tsx').then((m) => ({ default: m.EscenaDalton })))
const EscenaThomson = perezoso(() => import('./EscenasAtomo.tsx').then((m) => ({ default: m.EscenaThomson })))
const EscenaRutherford = perezoso(() => import('./EscenasAtomo.tsx').then((m) => ({ default: m.EscenaRutherford })))
const EscenaBohr = perezoso(() => import('./EscenasAtomo.tsx').then((m) => ({ default: m.EscenaBohr })))
const EscenaNube = perezoso(() => import('./EscenasAtomo.tsx').then((m) => ({ default: m.EscenaNube })))
const EscenaChadwick = perezoso(() => import('./EscenasAtomo.tsx').then((m) => ({ default: m.EscenaChadwick })))
const EscenaParticulas = perezoso(() => import('./EscenasAtomo.tsx').then((m) => ({ default: m.EscenaParticulas })))
const EscenaNumeros = perezoso(() => import('./EscenasAtomo.tsx').then((m) => ({ default: m.EscenaNumeros })))
const EscenaIones = perezoso(() => import('./EscenasAtomo.tsx').then((m) => ({ default: m.EscenaIones })))
const EscenaIsotopos = perezoso(() => import('./EscenasAtomo.tsx').then((m) => ({ default: m.EscenaIsotopos })))
const EscenaNivelesE = perezoso(() => import('./EscenasAtomo.tsx').then((m) => ({ default: m.EscenaNivelesE })))
const EscenaMoeller = perezoso(() => import('./EscenasAtomo.tsx').then((m) => ({ default: m.EscenaMoeller })))
const EscenaCajas = perezoso(() => import('./EscenasAtomo.tsx').then((m) => ({ default: m.EscenaCajas })))
const EscenaCuanticos = perezoso(() => import('./EscenasAtomo.tsx').then((m) => ({ default: m.EscenaCuanticos })))
const EscenaRiesgo = perezoso(() => import('./EscenasRiesgo.tsx').then((m) => ({ default: m.EscenaRiesgo })))
const EscenaArmero = perezoso(() => import('./EscenasRiesgo.tsx').then((m) => ({ default: m.EscenaArmero })))
const EscenaEvacuacion = perezoso(() => import('./EscenasRiesgo.tsx').then((m) => ({ default: m.EscenaEvacuacion })))
const EscenaProyectoAula = perezoso(() => import('./EscenasSostenibilidad.tsx').then((m) => ({ default: m.EscenaProyectoAula })))
const EscenaCicloAgua = perezoso(() => import('./EscenasCiclos.tsx').then((m) => ({ default: m.EscenaCicloAgua })))
const EscenaCicloCarbono = perezoso(() => import('./EscenasCiclos.tsx').then((m) => ({ default: m.EscenaCicloCarbono })))
const EscenaCicloNitrogeno = perezoso(() => import('./EscenasCiclos.tsx').then((m) => ({ default: m.EscenaCicloNitrogeno })))
const EscenaCicloFosforo = perezoso(() => import('./EscenasCiclos.tsx').then((m) => ({ default: m.EscenaCicloFosforo })))

export const ESCENAS: Record<string, ComponentType<{ fase: string }>> = {
  ...ESCENAS_ORGANICA,
  ...ESCENAS_VIVAS,
  mitosis: EscenaMitosis,
  meiosis: EscenaMeiosis,
  niveles: EscenaNiveles,
  ciclo: EscenaCiclo,
  citocinesis: EscenaCitocinesis,
  'animal-vegetal': EscenaAnimalVegetal,
  'pro-eu': EscenaProEu,
  endosimbiosis: EscenaEndosimbiosis,
  respiracion: EscenaRespiracion,
  'muerte-celular': EscenaMuerteCelular,
  diferenciacion: EscenaDiferenciacion,
  fotosintesis: EscenaFotosintesis,
  origen: EscenaOrigen,
  microscopio: EscenaMicroscopio,
  'repro-unicelulares': EscenaUnicelulares,
  flor: EscenaFlor,
  esqueje: EscenaEsqueje,
  'por-pedazos': EscenaPorPedazos,
  desarrollo: EscenaDesarrollo,
  'repro-animales': EscenaAnimales,
  aumento: EscenaAumento,
  mendel: EscenaMendel,
  griffith: EscenaGriffith,
  avery: EscenaAvery,
  'hershey-chase': EscenaHersheyChase,
  miescher: EscenaMiescher,
  foto51: EscenaFoto51,
  'doble-helice': EscenaDobleHelice,
  redescubrimiento: EscenaRedescubrimiento,
  morgan: EscenaMorgan,
  chargaff: EscenaChargaff,
  meselson: EscenaMeselson,
  codigo: EscenaCodigo,
  genoma: EscenaGenoma,
  crispr: EscenaCrispr,
  'zoom-adn': EscenaZoomAdn,
  nucleotido: EscenaNucleotido,
  'adn-arn': EscenaAdnArn,
  empaquetamiento: EscenaEmpaquetamiento,
  gen: EscenaGen,
  'para-que-copiar': EscenaParaQueCopiar,
  horquilla: EscenaHorquilla,
  'modelos-replicacion': EscenaModelos,
  'enzimas-replicacion': EscenaEnzimas,
  'errores-replicacion': EscenaErrores,
  dogma: EscenaDogma,
  transcripcion: EscenaTranscripcion,
  'lectura-codones': EscenaLecturaCodones,
  traduccion: EscenaTraduccion,
  regulacion: EscenaRegulacion,
  splicing: EscenaSplicing,
  incompleta: EscenaIncompleta,
  codominancia: EscenaCodominancia,
  abo: EscenaAbo,
  ligada: EscenaLigada,
  genealogia: EscenaGenealogia,
  poligenica: EscenaPoligenica,
  'que-es-mutacion': EscenaQueEsMutacion,
  puntuales: EscenaPuntuales,
  falciforme: EscenaFalciforme,
  'no-disyuncion': EscenaNoDisyuncion,
  cromosomicas: EscenaCromosomicas,
  variacion: EscenaVariacion,
  'biotec-que': EscenaBiotecQue,
  insulina: EscenaInsulina,
  pcr: EscenaPcr,
  transgenico: EscenaTransgenico,
  edicion: EscenaEdicion,
  debate: EscenaDebate,
  clonacion: EscenaClonacion,
  fiv: EscenaFiv,
  'terapia-genica': EscenaTerapiaGenica,
  'ecologia-que': EscenaEcologiaQue,
  'niveles-ecologicos': EscenaNivelesEcologicos,
  'habitat-nicho': EscenaHabitatNicho,
  factores: EscenaFactores,
  pisos: EscenaPisos,
  'ecosistemas-colombia': EscenaEcosistemasColombia,
  tolerancia: EscenaTolerancia,
  productores: EscenaProductores,
  cadena: EscenaCadena,
  piramide: EscenaPiramide,
  intraespecificas: EscenaIntraespecificas,
  depredacion: EscenaDepredacion,
  simbiosis: EscenaSimbiosis,
  densidad: EscenaDensidad,
  crecimiento: EscenaCrecimiento,
  'depredador-presa': EscenaDepredadorPresa,
  'sucesion-primaria': EscenaSucesionPrimaria,
  'sucesion-secundaria': EscenaSucesionSecundaria,
  perturbaciones: EscenaPerturbaciones,
  'biodiversidad-niveles': EscenaBiodiversidadNiveles,
  megadiversa: EscenaMegadiversa,
  amenazas: EscenaAmenazas,
  conservar: EscenaConservar,
  territorio: EscenaTerritorio,
  calendario: EscenaCalendario,
  policultivo: EscenaPolicultivo,
  dialogo: EscenaDialogo,
  'optico-electronico': EscenaOpticoElectronico,
  'celula-animal': EscenaZoomCelula,
  'celula-vegetal': ({ fase }) => createElement(EscenaZoomCelula, { fase, vegetal: true }),
  'ev-linneo': EscenaLinneo,
  'ev-lamarck': EscenaLamarck,
  'ev-cuvier': EscenaCuvier,
  'ev-lyell': EscenaLyell,
  'ev-beagle': EscenaBeagle,
  'ev-seleccion': EscenaSeleccion,
  'ev-sintesis': EscenaSintesis,
  'ev-ritmos': EscenaRitmos,
  'ev-fosil': EscenaFosil,
  'ev-anatomia': EscenaAnatomia,
  'ev-embriones': EscenaEmbriones,
  'ev-islas': EscenaIslas,
  'ev-molecular': EscenaMolecular,
  'ev-polillas': EscenaPolillas,
  'ev-maiz': EscenaMaiz,
  'ev-resistencia': EscenaResistencia,
  'ev-tipos-seleccion': EscenaTiposSeleccion,
  'ev-adaptacion': EscenaAdaptacion,
  'ev-frailejon': EscenaFrailejon,
  'ev-cactus': EscenaCactus,
  'ev-migracion': EscenaMigracion,
  'ev-mimetismo': EscenaMimetismo,
  'ev-acervo': EscenaAcervo,
  'ev-deriva': EscenaDeriva,
  'ev-flujo': EscenaFlujo,
  'ev-sexual': EscenaSexual,
  'ev-especie': EscenaEspecie,
  'ev-alopatrica': EscenaAlopatrica,
  'ev-poliploidia': EscenaPoliploidia,
  'ev-radiacion': EscenaRadiacion,
  'ev-categorias': EscenaCategorias,
  'ev-dominios': EscenaDominios,
  'ev-cladograma': EscenaCladograma,
  'ev-arbol-vida': EscenaArbolVida,
  'ev-oxigeno': EscenaOxigeno,
  'ev-tierra-firme': EscenaTierraFirme,
  'ev-extinciones': EscenaExtinciones,
  'ev-fosiles-colombia': EscenaFosilesColombia,
  'ev-homininos': EscenaHomininos,
  'ciclo-agua': EscenaCicloAgua,
  'ciclo-carbono': EscenaCicloCarbono,
  'ciclo-nitrogeno': EscenaCicloNitrogeno,
  'ciclo-fosforo': EscenaCicloFosforo,
  'agua-planeta': EscenaAguaPlaneta,
  cuenca: EscenaCuenca,
  'paramo-esponja': EscenaParamoEsponja,
  'formacion-suelo': EscenaFormacionSuelo,
  erosion: EscenaErosion,
  deforestacion: EscenaDeforestacion,
  invernadero: EscenaInvernadero,
  glaciares: EscenaGlaciares,
  enos: EscenaEnos,
  'aire-contaminado': EscenaAireContaminado,
  biomagnificacion: EscenaBiomagnificacion,
  eutrofizacion: EscenaEutrofizacion,
  hidroelectrica: EscenaHidroelectrica,
  'viaje-basura': EscenaViajeBasura,
  'materia-zoom': EscenaMateriaZoom,
  'cafe-quimica': EscenaCafeQuimica,
  'medir-materia': EscenaMedirMateria,
  'columna-densidad': EscenaColumnaDensidad,
  'hervir-altura': EscenaHervirAltura,
  'ciclo-estados': EscenaCicloEstados,
  'curva-calentamiento': EscenaCurvaCalentamiento,
  'papel-cambios': EscenaPapelCambios,
  'senales-quimicas': EscenaSenalesQuimicas,
  'machete-oxido': EscenaMacheteOxido,
  'particulas-clasificacion': EscenaParticulasClasificacion,
  'separar-mezclas': EscenaSepararMezclas,
  'at-democrito': EscenaDemocrito,
  'at-dalton': EscenaDalton,
  'at-thomson': EscenaThomson,
  'at-rutherford': EscenaRutherford,
  'at-bohr': EscenaBohr,
  'at-nube': EscenaNube,
  'at-chadwick': EscenaChadwick,
  'at-particulas': EscenaParticulas,
  'at-numeros': EscenaNumeros,
  'at-iones': EscenaIones,
  'at-isotopos': EscenaIsotopos,
  'at-niveles': EscenaNivelesE,
  'at-moeller': EscenaMoeller,
  'at-cajas': EscenaCajas,
  'at-cuanticos': EscenaCuanticos,
  'tp-historia': EscenaHistoriaTabla,
  'tp-estructura': EscenaEstructuraTabla,
  'tp-metales': EscenaMetales,
  'pp-radio': EscenaRadio,
  'pp-ionizacion': EscenaIonizacion,
  'pp-electronegatividad': EscenaElectronegatividad,
  'pp-metalico': EscenaCaracterMetalico,
  'en-octeto': EscenaOcteto,
  'en-ionico': EscenaIonico,
  'en-covalente': EscenaCovalente,
  'en-metalico': EscenaEnlaceMetalico,
  'fi-intra': EscenaIntra,
  'fi-polaridad': EscenaPolaridad,
  'fi-fuerzas': EscenaFuerzas,
  'fi-soluble': EscenaSoluble,
  'ra-descubrimiento': EscenaDescubrimiento,
  'ra-tipos': EscenaTiposRadiacion,
  'ra-fision': EscenaFision,
  'ox-idea': EscenaOxIdea,
  'ox-tabla': EscenaOxTabla,
  'ox-calculo': EscenaOxCalculo,
  'ox-ion': EscenaOxIon,
  'nom-mapa': EscenaNomMapa,
  'nom-cruce': EscenaNomCruce,
  'nom-hidroxido': EscenaNomHidroxido,
  'ac-hidracido': EscenaHidracido,
  'ac-oxacido': EscenaOxacido,
  'ac-aniones': EscenaAniones,
  'ac-sal': EscenaSal,
  're-ecuacion': EscenaEcuacion,
  're-tipos': EscenaTiposReaccion,
  're-combustion': EscenaCombustion,
  'ba-conservacion': EscenaConservacion,
  'ba-tanteo': EscenaTanteo,
  'ba-redox': EscenaRedox,
  'lp-lavoisier': EscenaLavoisier,
  'lp-proust': EscenaProust,
  'lp-dalton': EscenaDaltonLeyes,
  'mol-contar': EscenaMolContar,
  'mol-masa-molar': EscenaMasaMolar,
  'mol-camino': EscenaCaminoMol,
  'es-receta': EscenaReceta,
  'es-masa': EscenaMasaMasa,
  'es-limite': EscenaLimite,
  'gas-particulas': EscenaGasParticulas,
  'gas-variables': EscenaGasVariables,
  kelvin: EscenaKelvin,
  torricelli: EscenaTorricelli,
  'presion-altura': EscenaPresionAltura,
  'ley-boyle': EscenaBoyle,
  'ley-charles': EscenaCharles,
  'ley-gay-lussac': EscenaGayLussac,
  'ley-avogadro': EscenaAvogadro,
  'dalton-graham': EscenaDaltonGraham,
  'agua-puentes': EscenaAguaPuentes,
  'tension-superficial': EscenaTensionSuperficial,
  'calor-especifico': EscenaCalorEspecifico,
  'hielo-flota': EscenaHieloFlota,
  'presion-vapor': EscenaPresionVapor,
  solidos: EscenaSolidos,
  disolver: EscenaDisolver,
  saturacion: EscenaSaturacion,
  'factores-solubilidad': EscenaFactoresSolubilidad,
  'curvas-solubilidad': EscenaCurvasSolubilidad,
  'tipos-mezcla': EscenaTiposMezcla,
  'concentracion-color': EscenaConcentracionColor,
  'ppm-piscina': EscenaPpm,
  'etiquetas-comparar': EscenaEtiquetas,
  'preparar-molar': EscenaPrepararMolar,
  dilucion: EscenaDilucion,
  'velocidad-reaccion': EscenaVelocidadReaccion,
  'factores-velocidad': EscenaFactoresVelocidad,
  colisiones: EscenaColisiones,
  'energia-activacion': EscenaEnergiaActivacion,
  'conservar-alimentos': EscenaConservarAlimentos,
  'ida-vuelta': EscenaIdaVuelta,
  'equilibrio-dinamico': EscenaEquilibrioDinamico,
  'le-chatelier': EscenaLeChatelier,
  'equilibrio-naturaleza': EscenaEquilibrioNaturaleza,
  'acido-base': EscenaAcidoBase,
  'repollo-indicador': EscenaRepolloIndicador,
  'suelo-ph': EscenaSueloPh,
  'fuerte-debil': EscenaFuerteDebil,
  titulacion: EscenaTitulacion,
  raoult: EscenaRaoult,
  'ebullicion-congelacion': EscenaEbullicionCongelacion,
  'osmosis-u': EscenaOsmosisU,
  compostaje: EscenaCompostaje,
  riesgo: EscenaRiesgo,
  armero: EscenaArmero,
  evacuacion: EscenaEvacuacion,
  'proyecto-aula': EscenaProyectoAula,
  'homeo-equilibrio': EscenaHomeoEquilibrio,
  'homeo-asa': EscenaHomeoAsa,
  'homeo-temperatura': EscenaHomeoTemperatura,
  'homeo-agua': EscenaHomeoAgua,
  'homeo-glucosa': EscenaHomeoGlucosa,
  'homeo-sistemas': EscenaHomeoSistemas,
  'dig-recorrido': EscenaDigRecorrido,
  'dig-enzimas': EscenaDigEnzimas,
  'dig-absorcion': EscenaDigAbsorcion,
  'dig-animales': EscenaDigAnimales,
  'resp-ventilacion': EscenaRespVentilacion,
  'resp-alveolo': EscenaRespAlveolo,
  'circ-corazon': EscenaCircCorazon,
  'circ-doble': EscenaCircDoble,
  'circ-sangre': EscenaCircSangre,
  'resp-animales': EscenaRespAnimales,
  'exc-organos': EscenaExcOrganos,
  'exc-urinario': EscenaExcUrinario,
  'exc-nefrona': EscenaExcNefrona,
  'exc-peces': EscenaExcPeces,
  'inm-lineas': EscenaInmLineas,
  'inm-fagocito': EscenaInmFagocito,
  'inm-anticuerpos': EscenaInmAnticuerpos,
  'inm-vacuna': EscenaInmVacuna,
  'ner-mapa': EscenaNerMapa,
  'ner-neurona': EscenaNerNeurona,
  'ner-sinapsis': EscenaNerSinapsis,
  'ner-reflejo': EscenaNerReflejo,
  'ner-encefalo': EscenaNerEncefalo,
  'end-hormona': EscenaEndHormona,
  'end-glandulas': EscenaEndGlandulas,
  'end-diabetes': EscenaEndDiabetes,
  'end-estres': EscenaEndEstres,
  'loc-esqueleto': EscenaLocEsqueleto,
  'loc-hueso': EscenaLocHueso,
  'loc-articulaciones': EscenaLocArticulaciones,
  'loc-antagonistas': EscenaLocAntagonistas,
  'loc-sarcomero': EscenaLocSarcomero,
  'salud-plato': EscenaSaludPlato,
  'salud-sueno': EscenaSaludSueno,
  'rep-sistemas': EscenaRepSistemas,
  'rep-fecundacion': EscenaRepFecundacion,
  'rep-ciclo': EscenaRepCiclo,
  'rep-embarazo': EscenaRepEmbarazo,
}
