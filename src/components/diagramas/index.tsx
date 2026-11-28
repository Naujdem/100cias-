import type { ComponentType } from 'react'
import { NIVELES } from './NivelesOrganizacion.tsx'
import { CASOS_OXIGENO, CASOS_MUERTE, CASOS_TEJIDOS, CASOS_REPRODUCCION } from './ClasificaCasos.tsx'

/** Registro de diagramas interactivos. La clave es el valor de `bloque.diagrama`. */
import { DIAGRAMAS_ORGANICA } from './organica.ts'
import { perezoso } from '../../lib/perezoso.ts'

const CorchoHooke = perezoso(() => import('./CorchoHooke.tsx'))
const TejidosCelulas = perezoso(() => import('./TejidosCelulas.tsx'))
const DivisionCelular = perezoso(() => import('./DivisionCelular.tsx'))
const ExperimentoPasteur = perezoso(() => import('./ExperimentoPasteur.tsx'))
const CuentaComoCelula = perezoso(() => import('./CuentaComoCelula.tsx'))
const Endosimbiosis = perezoso(() => import('./Endosimbiosis.tsx'))
const NivelesOrganizacion = perezoso(() => import('./NivelesOrganizacion.tsx'))
const NivelesJuego = perezoso(() => import('./NivelesJuego.tsx'))
const CelulaUrgencias = perezoso(() => import('./CelulaUrgencias.tsx'))
const ArmaCelula = perezoso(() => import('./ArmaCelula.tsx'))
const CarreraProteina = perezoso(() => import('./CarreraProteina.tsx'))
const LisosomaJuego = perezoso(() => import('./JuegosDecide.tsx').then((m) => ({ default: m.LisosomaJuego })))
const CitoplasmaJuego = perezoso(() => import('./JuegosDecide.tsx').then((m) => ({ default: m.CitoplasmaJuego })))
const CitoesqueletoJuego = perezoso(() => import('./JuegosDecide.tsx').then((m) => ({ default: m.CitoesqueletoJuego })))
const RibosomaJuego = perezoso(() => import('./JuegosDecide.tsx').then((m) => ({ default: m.RibosomaJuego })))
const PeroxisomaJuego = perezoso(() => import('./JuegosDecide.tsx').then((m) => ({ default: m.PeroxisomaJuego })))
const ParedMatrizJuego = perezoso(() => import('./JuegosDecide.tsx').then((m) => ({ default: m.ParedMatrizJuego })))
const MitocondriaJuego = perezoso(() => import('./JuegosPropios.tsx').then((m) => ({ default: m.MitocondriaJuego })))
const NucleoJuego = perezoso(() => import('./JuegosPropios.tsx').then((m) => ({ default: m.NucleoJuego })))
const ComparadorRotulado = perezoso(() => import('./ComparadorRotulado.tsx'))
const EnfocaMuestra = perezoso(() => import('./EnfocaMuestra.tsx'))
const ReproUnicelularesJuego = perezoso(() => import('./JuegosDecide2.tsx').then((m) => ({ default: m.ReproUnicelularesJuego })))
const ReproPlantasJuego = perezoso(() => import('./JuegosDecide2.tsx').then((m) => ({ default: m.ReproPlantasJuego })))
const ReproAnimalesJuego = perezoso(() => import('./JuegosDecide2.tsx').then((m) => ({ default: m.ReproAnimalesJuego })))
const PartesMicroscopioJuego = perezoso(() => import('./JuegosDecide2.tsx').then((m) => ({ default: m.PartesMicroscopioJuego })))
const AumentoJuego = perezoso(() => import('./JuegosDecide2.tsx').then((m) => ({ default: m.AumentoJuego })))
const OpticoElectronicoJuego = perezoso(() => import('./JuegosDecide2.tsx').then((m) => ({ default: m.OpticoElectronicoJuego })))
const FotoRespJuego = perezoso(() => import('./JuegosDecide2.tsx').then((m) => ({ default: m.FotoRespJuego })))
const DescubridoresJuego = perezoso(() => import('./JuegosDecide2.tsx').then((m) => ({ default: m.DescubridoresJuego })))
const UniPluriJuego = perezoso(() => import('./JuegosDecide2.tsx').then((m) => ({ default: m.UniPluriJuego })))
const ProEuJuego = perezoso(() => import('./JuegosDecide2.tsx').then((m) => ({ default: m.ProEuJuego })))
const AnimalVegetalJuego = perezoso(() => import('./JuegosDecide2.tsx').then((m) => ({ default: m.AnimalVegetalJuego })))
const CicloJuego = perezoso(() => import('./JuegosDecide2.tsx').then((m) => ({ default: m.CicloJuego })))
const DiploideJuego = perezoso(() => import('./JuegosDecide2.tsx').then((m) => ({ default: m.DiploideJuego })))
const MetabolismoJuego = perezoso(() => import('./JuegosDecide2.tsx').then((m) => ({ default: m.MetabolismoJuego })))
const TejidosVegetalesJuego = perezoso(() => import('./JuegosDecide2.tsx').then((m) => ({ default: m.TejidosVegetalesJuego })))
const SistemasJuego = perezoso(() => import('./JuegosDecide2.tsx').then((m) => ({ default: m.SistemasJuego })))
const AtpJuego = perezoso(() => import('./JuegosDecide3.tsx').then((m) => ({ default: m.AtpJuego })))
const CelulasMadreJuego = perezoso(() => import('./JuegosDecide3.tsx').then((m) => ({ default: m.CelulasMadreJuego })))
const CitocinesisJuego = perezoso(() => import('./JuegosDecide3.tsx').then((m) => ({ default: m.CitocinesisJuego })))
const ColoniasJuego = perezoso(() => import('./JuegosDecide3.tsx').then((m) => ({ default: m.ColoniasJuego })))
const ControlCicloJuego = perezoso(() => import('./JuegosDecide3.tsx').then((m) => ({ default: m.ControlCicloJuego })))
const CromatinaJuego = perezoso(() => import('./JuegosDecide3.tsx').then((m) => ({ default: m.CromatinaJuego })))
const CuantosCromosomasJuego = perezoso(() => import('./JuegosDecide3.tsx').then((m) => ({ default: m.CuantosCromosomasJuego })))
const DiferenciacionJuego = perezoso(() => import('./JuegosDecide3.tsx').then((m) => ({ default: m.DiferenciacionJuego })))
const EndosimbiosisJuego = perezoso(() => import('./JuegosDecide3.tsx').then((m) => ({ default: m.EndosimbiosisJuego })))
const EspecializadasJuego = perezoso(() => import('./JuegosDecide3.tsx').then((m) => ({ default: m.EspecializadasJuego })))
const EucariotasJuego = perezoso(() => import('./JuegosDecide3.tsx').then((m) => ({ default: m.EucariotasJuego })))
const HookeLeeuJuego = perezoso(() => import('./JuegosDecide3.tsx').then((m) => ({ default: m.HookeLeeuJuego })))
const MeiosisIoIIJuego = perezoso(() => import('./JuegosDecide3.tsx').then((m) => ({ default: m.MeiosisIoIIJuego })))
const OficioJuego = perezoso(() => import('./JuegosDecide3.tsx').then((m) => ({ default: m.OficioJuego })))
const OrigenCelulasJuego = perezoso(() => import('./JuegosDecide3.tsx').then((m) => ({ default: m.OrigenCelulasJuego })))
const OrigenPluriJuego = perezoso(() => import('./JuegosDecide3.tsx').then((m) => ({ default: m.OrigenPluriJuego })))
const ParaQueDividirseJuego = perezoso(() => import('./JuegosDecide3.tsx').then((m) => ({ default: m.ParaQueDividirseJuego })))
const PasteurJuego = perezoso(() => import('./JuegosDecide3.tsx').then((m) => ({ default: m.PasteurJuego })))
const SchleidenSchwannJuego = perezoso(() => import('./JuegosDecide3.tsx').then((m) => ({ default: m.SchleidenSchwannJuego })))
const SenalJuego = perezoso(() => import('./JuegosDecide3.tsx').then((m) => ({ default: m.SenalJuego })))
const TeoriaModernaJuego = perezoso(() => import('./JuegosDecide3.tsx').then((m) => ({ default: m.TeoriaModernaJuego })))
const UnicelularesJuego = perezoso(() => import('./JuegosDecide3.tsx').then((m) => ({ default: m.UnicelularesJuego })))
const UnionesJuego = perezoso(() => import('./JuegosDecide3.tsx').then((m) => ({ default: m.UnionesJuego })))
const VariedadJuego = perezoso(() => import('./JuegosDecide3.tsx').then((m) => ({ default: m.VariedadJuego })))
const VentajasJuego = perezoso(() => import('./JuegosDecide3.tsx').then((m) => ({ default: m.VentajasJuego })))
const VirusJuego = perezoso(() => import('./JuegosDecide3.tsx').then((m) => ({ default: m.VirusJuego })))
const AveryJuego = perezoso(() => import('./JuegosHistoriaGenetica.tsx').then((m) => ({ default: m.AveryJuego })))
const GriffithJuego = perezoso(() => import('./JuegosHistoriaGenetica.tsx').then((m) => ({ default: m.GriffithJuego })))
const HersheyChaseJuego = perezoso(() => import('./JuegosHistoriaGenetica.tsx').then((m) => ({ default: m.HersheyChaseJuego })))
const MiescherJuego = perezoso(() => import('./JuegosHistoriaGenetica.tsx').then((m) => ({ default: m.MiescherJuego })))
const Foto51Juego = perezoso(() => import('./JuegosHistoriaGenetica.tsx').then((m) => ({ default: m.Foto51Juego })))
const PiezasDobleHeliceJuego = perezoso(() => import('./JuegosHistoriaGenetica.tsx').then((m) => ({ default: m.PiezasDobleHeliceJuego })))
const RedescubrimientoJuego = perezoso(() => import('./JuegosHistoriaGenetica.tsx').then((m) => ({ default: m.RedescubrimientoJuego })))
const MorganJuego = perezoso(() => import('./JuegosHistoriaGenetica.tsx').then((m) => ({ default: m.MorganJuego })))
const ChargaffJuego = perezoso(() => import('./JuegosHistoriaGenetica.tsx').then((m) => ({ default: m.ChargaffJuego })))
const MeselsonJuego = perezoso(() => import('./JuegosHistoriaGenetica.tsx').then((m) => ({ default: m.MeselsonJuego })))
const CodigoJuego = perezoso(() => import('./JuegosHistoriaGenetica.tsx').then((m) => ({ default: m.CodigoJuego })))
const GenomaJuego = perezoso(() => import('./JuegosHistoriaGenetica.tsx').then((m) => ({ default: m.GenomaJuego })))
const CrisprJuego = perezoso(() => import('./JuegosHistoriaGenetica.tsx').then((m) => ({ default: m.CrisprJuego })))
const MendelVidaJuego = perezoso(() => import('./JuegosHistoriaGenetica.tsx').then((m) => ({ default: m.MendelVidaJuego })))
const ArmaHelice = perezoso(() => import('./ArmaHelice.tsx'))
const DondeEstaJuego = perezoso(() => import('./JuegosAdn.tsx').then((m) => ({ default: m.DondeEstaJuego })))
const NucleotidoJuego = perezoso(() => import('./JuegosAdn.tsx').then((m) => ({ default: m.NucleotidoJuego })))
const ParejaBaseJuego = perezoso(() => import('./JuegosAdn.tsx').then((m) => ({ default: m.ParejaBaseJuego })))
const AdnArnJuego = perezoso(() => import('./JuegosAdn.tsx').then((m) => ({ default: m.AdnArnJuego })))
const CromosomasJuego = perezoso(() => import('./JuegosAdn.tsx').then((m) => ({ default: m.CromosomasJuego })))
const GenAleloJuego = perezoso(() => import('./JuegosAdn.tsx').then((m) => ({ default: m.GenAleloJuego })))
const ParaQueCopiarJuego = perezoso(() => import('./JuegosReplicacion.tsx').then((m) => ({ default: m.ParaQueCopiarJuego })))
const HorquillaJuego = perezoso(() => import('./JuegosReplicacion.tsx').then((m) => ({ default: m.HorquillaJuego })))
const ModelosJuego = perezoso(() => import('./JuegosReplicacion.tsx').then((m) => ({ default: m.ModelosJuego })))
const EnzimasJuego = perezoso(() => import('./JuegosReplicacion.tsx').then((m) => ({ default: m.EnzimasJuego })))
const ErroresJuego = perezoso(() => import('./JuegosReplicacion.tsx').then((m) => ({ default: m.ErroresJuego })))
const DogmaJuego = perezoso(() => import('./JuegosExpresion.tsx').then((m) => ({ default: m.DogmaJuego })))
const TranscripcionJuego = perezoso(() => import('./JuegosExpresion.tsx').then((m) => ({ default: m.TranscripcionJuego })))
const CodigoGeneticoJuego = perezoso(() => import('./JuegosExpresion.tsx').then((m) => ({ default: m.CodigoGeneticoJuego })))
const TraduccionJuego = perezoso(() => import('./JuegosExpresion.tsx').then((m) => ({ default: m.TraduccionJuego })))
const RegulacionJuego = perezoso(() => import('./JuegosExpresion.tsx').then((m) => ({ default: m.RegulacionJuego })))
const SplicingJuego = perezoso(() => import('./JuegosExpresion.tsx').then((m) => ({ default: m.SplicingJuego })))
const RuedaCodones = perezoso(() => import('./RuedaCodones.tsx'))
const PunnettNoMendel = perezoso(() => import('./PunnettNoMendel.tsx'))
const MutaGen = perezoso(() => import('./MutaGen.tsx'))
const PcrCiclos = perezoso(() => import('./PcrCiclos.tsx'))
const EcologiaQueJuego = perezoso(() => import('./JuegosEcologia.tsx').then((m) => ({ default: m.EcologiaQueJuego })))
const NivelesEcologicosJuego = perezoso(() => import('./JuegosEcologia.tsx').then((m) => ({ default: m.NivelesEcologicosJuego })))
const HabitatNichoJuego = perezoso(() => import('./JuegosEcologia.tsx').then((m) => ({ default: m.HabitatNichoJuego })))
const FactoresJuego = perezoso(() => import('./JuegosEcologia.tsx').then((m) => ({ default: m.FactoresJuego })))
const PisosJuego = perezoso(() => import('./JuegosEcologia.tsx').then((m) => ({ default: m.PisosJuego })))
const EcosistemasColombiaJuego = perezoso(() => import('./JuegosEcologia.tsx').then((m) => ({ default: m.EcosistemasColombiaJuego })))
const ToleranciaJuego = perezoso(() => import('./JuegosEcologia.tsx').then((m) => ({ default: m.ToleranciaJuego })))
const PisosTermicos = perezoso(() => import('./PisosTermicos.tsx'))
const RedTrofica = perezoso(() => import('./RedTrofica.tsx'))
const IntraJuego = perezoso(() => import('./JuegosRelaciones.tsx').then((m) => ({ default: m.IntraJuego })))
const DepredacionJuego = perezoso(() => import('./JuegosRelaciones.tsx').then((m) => ({ default: m.DepredacionJuego })))
const SimbiosisJuego = perezoso(() => import('./JuegosRelaciones.tsx').then((m) => ({ default: m.SimbiosisJuego })))
const SimuladorPoblaciones = perezoso(() => import('./SimuladorPoblaciones.tsx'))
const DensidadJuego = perezoso(() => import('./JuegosPoblaciones.tsx').then((m) => ({ default: m.DensidadJuego })))
const CrecimientoJuego = perezoso(() => import('./JuegosPoblaciones.tsx').then((m) => ({ default: m.CrecimientoJuego })))
const DepredadorPresaJuego = perezoso(() => import('./JuegosPoblaciones.tsx').then((m) => ({ default: m.DepredadorPresaJuego })))
const SucesionPrimariaJuego = perezoso(() => import('./JuegosSucesion.tsx').then((m) => ({ default: m.SucesionPrimariaJuego })))
const SucesionSecundariaJuego = perezoso(() => import('./JuegosSucesion.tsx').then((m) => ({ default: m.SucesionSecundariaJuego })))
const PerturbacionesJuego = perezoso(() => import('./JuegosSucesion.tsx').then((m) => ({ default: m.PerturbacionesJuego })))
const BiodiversidadNivelesJuego = perezoso(() => import('./JuegosBiodiversidad.tsx').then((m) => ({ default: m.BiodiversidadNivelesJuego })))
const MegadiversaJuego = perezoso(() => import('./JuegosBiodiversidad.tsx').then((m) => ({ default: m.MegadiversaJuego })))
const AmenazasJuego = perezoso(() => import('./JuegosBiodiversidad.tsx').then((m) => ({ default: m.AmenazasJuego })))
const ConservarJuego = perezoso(() => import('./JuegosBiodiversidad.tsx').then((m) => ({ default: m.ConservarJuego })))
const LinneoJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.LinneoJuego })))
const LamarckJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.LamarckJuego })))
const CuvierJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.CuvierJuego })))
const LyellJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.LyellJuego })))
const BeagleJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.BeagleJuego })))
const DarwinWallaceJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.DarwinWallaceJuego })))
const SintesisJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.SintesisJuego })))
const RitmosJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.RitmosJuego })))
const FosilJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.FosilJuego })))
const AnatomiaJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.AnatomiaJuego })))
const EmbrionesJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.EmbrionesJuego })))
const BiogeografiaJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.BiogeografiaJuego })))
const MolecularJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.MolecularJuego })))
const IngredientesJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.IngredientesJuego })))
const PolillasJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.PolillasJuego })))
const ArtificialJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.ArtificialJuego })))
const ResistenciaJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.ResistenciaJuego })))
const TiposSeleccionJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.TiposSeleccionJuego })))
const AdaptacionJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.AdaptacionJuego })))
const MorfologicaJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.MorfologicaJuego })))
const FisiologicaJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.FisiologicaJuego })))
const ConductaJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.ConductaJuego })))
const MimetismoJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.MimetismoJuego })))
const MecanismosJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.MecanismosJuego })))
const DerivaJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.DerivaJuego })))
const FlujoJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.FlujoJuego })))
const SexualJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.SexualJuego })))
const HardyJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.HardyJuego })))
const EspecieJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.EspecieJuego })))
const AislamientoJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.AislamientoJuego })))
const AlopatricaJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.AlopatricaJuego })))
const RadiacionJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.RadiacionJuego })))
const CategoriasJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.CategoriasJuego })))
const DominiosJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.DominiosJuego })))
const CladogramaJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.CladogramaJuego })))
const ArbolVidaJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.ArbolVidaJuego })))
const OrdenHistoriaJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.OrdenHistoriaJuego })))
const ExtincionesJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.ExtincionesJuego })))
const FosilesColombiaJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.FosilesColombiaJuego })))
const HumanosJuego = perezoso(() => import('./JuegosHistoriaEvolucion.tsx').then((m) => ({ default: m.HumanosJuego })))
const CalendarioTierra = perezoso(() => import('./CalendarioTierra.tsx'))
const Clasificador = perezoso(() => import('./Clasificador.tsx'))
const IstmoPanama = perezoso(() => import('./IstmoPanama.tsx'))
const SimuladorDeriva = perezoso(() => import('./SimuladorDeriva.tsx'))
const ColibriFlores = perezoso(() => import('./ColibriFlores.tsx'))
const SimuladorPolillas = perezoso(() => import('./SimuladorPolillas.tsx'))
const ExtremidadesHomologas = perezoso(() => import('./ExtremidadesHomologas.tsx'))
const TerritorioJuego = perezoso(() => import('./JuegosTerritorio.tsx').then((m) => ({ default: m.TerritorioJuego })))
const CalendarioJuego = perezoso(() => import('./JuegosTerritorio.tsx').then((m) => ({ default: m.CalendarioJuego })))
const PolicultivoJuego = perezoso(() => import('./JuegosTerritorio.tsx').then((m) => ({ default: m.PolicultivoJuego })))
const DialogoJuego = perezoso(() => import('./JuegosTerritorio.tsx').then((m) => ({ default: m.DialogoJuego })))
const ProductoresJuego = perezoso(() => import('./JuegosEnergia.tsx').then((m) => ({ default: m.ProductoresJuego })))
const CadenaJuego = perezoso(() => import('./JuegosEnergia.tsx').then((m) => ({ default: m.CadenaJuego })))
const RedJuego = perezoso(() => import('./JuegosEnergia.tsx').then((m) => ({ default: m.RedJuego })))
const PiramideJuego = perezoso(() => import('./JuegosEnergia.tsx').then((m) => ({ default: m.PiramideJuego })))
const BiotecQueJuego = perezoso(() => import('./JuegosBiotec.tsx').then((m) => ({ default: m.BiotecQueJuego })))
const InsulinaJuego = perezoso(() => import('./JuegosBiotec.tsx').then((m) => ({ default: m.InsulinaJuego })))
const PcrJuego = perezoso(() => import('./JuegosBiotec.tsx').then((m) => ({ default: m.PcrJuego })))
const TransgenicoJuego = perezoso(() => import('./JuegosBiotec.tsx').then((m) => ({ default: m.TransgenicoJuego })))
const EdicionJuego = perezoso(() => import('./JuegosBiotec.tsx').then((m) => ({ default: m.EdicionJuego })))
const DebateJuego = perezoso(() => import('./JuegosBiotec.tsx').then((m) => ({ default: m.DebateJuego })))
const ClonacionJuego = perezoso(() => import('./JuegosBiotec.tsx').then((m) => ({ default: m.ClonacionJuego })))
const FivJuego = perezoso(() => import('./JuegosBiotec.tsx').then((m) => ({ default: m.FivJuego })))
const TerapiaGenicaJuego = perezoso(() => import('./JuegosBiotec.tsx').then((m) => ({ default: m.TerapiaGenicaJuego })))
const QueEsMutacionJuego = perezoso(() => import('./JuegosMutaciones.tsx').then((m) => ({ default: m.QueEsMutacionJuego })))
const PuntualesJuego = perezoso(() => import('./JuegosMutaciones.tsx').then((m) => ({ default: m.PuntualesJuego })))
const EfectosJuego = perezoso(() => import('./JuegosMutaciones.tsx').then((m) => ({ default: m.EfectosJuego })))
const NumericasJuego = perezoso(() => import('./JuegosMutaciones.tsx').then((m) => ({ default: m.NumericasJuego })))
const CromosomicasJuego = perezoso(() => import('./JuegosMutaciones.tsx').then((m) => ({ default: m.CromosomicasJuego })))
const VariacionJuego = perezoso(() => import('./JuegosMutaciones.tsx').then((m) => ({ default: m.VariacionJuego })))
const IncompletaJuego = perezoso(() => import('./JuegosNoMendel.tsx').then((m) => ({ default: m.IncompletaJuego })))
const CodominanciaJuego = perezoso(() => import('./JuegosNoMendel.tsx').then((m) => ({ default: m.CodominanciaJuego })))
const SangreJuego = perezoso(() => import('./JuegosNoMendel.tsx').then((m) => ({ default: m.SangreJuego })))
const LigadaJuego = perezoso(() => import('./JuegosNoMendel.tsx').then((m) => ({ default: m.LigadaJuego })))
const GenealogiaJuego = perezoso(() => import('./JuegosNoMendel.tsx').then((m) => ({ default: m.GenealogiaJuego })))
const PoligenicaJuego = perezoso(() => import('./JuegosNoMendel.tsx').then((m) => ({ default: m.PoligenicaJuego })))
const FasesMitosis = perezoso(() => import('./FasesMitosis.tsx'))
const MeiosisJuego = perezoso(() => import('./MeiosisJuego.tsx'))
const ClasificaCasos = perezoso(() => import('./ClasificaCasos.tsx'))
const Diferenciacion = perezoso(() => import('./Organismo.tsx').then((m) => ({ default: m.Diferenciacion })))
const CelulasMadre = perezoso(() => import('./Organismo.tsx').then((m) => ({ default: m.CelulasMadre })))
const TejidosAnimales = perezoso(() => import('./Organismo.tsx').then((m) => ({ default: m.TejidosAnimales })))
const TejidosVegetales = perezoso(() => import('./Organismo.tsx').then((m) => ({ default: m.TejidosVegetales })))
const OrganoTejidos = perezoso(() => import('./Organismo.tsx').then((m) => ({ default: m.OrganoTejidos })))
const ReproduccionTipos = perezoso(() => import('./Organismo.tsx').then((m) => ({ default: m.ReproduccionTipos })))
const EnzimaLlave = perezoso(() => import('./MetabolismoCelular.tsx').then((m) => ({ default: m.EnzimaLlave })))
const AtpPila = perezoso(() => import('./MetabolismoCelular.tsx').then((m) => ({ default: m.AtpPila })))
const RespiracionFermentacion = perezoso(() => import('./MetabolismoCelular.tsx').then((m) => ({ default: m.RespiracionFermentacion })))
const SenalesCelulares = perezoso(() => import('./MetabolismoCelular.tsx').then((m) => ({ default: m.SenalesCelulares })))
const UnionesCelulares = perezoso(() => import('./MetabolismoCelular.tsx').then((m) => ({ default: m.UnionesCelulares })))
const MuerteCelular = perezoso(() => import('./MetabolismoCelular.tsx').then((m) => ({ default: m.MuerteCelular })))
const ParesHomologos = perezoso(() => import('./Meiosis.tsx').then((m) => ({ default: m.ParesHomologos })))
const CuentaCromosomas = perezoso(() => import('./Meiosis.tsx').then((m) => ({ default: m.CuentaCromosomas })))
const MeiosisPasos = perezoso(() => import('./Meiosis.tsx').then((m) => ({ default: m.MeiosisPasos })))
const VariedadGametos = perezoso(() => import('./Meiosis.tsx').then((m) => ({ default: m.VariedadGametos })))
const ComparaMitosisMeiosis = perezoso(() => import('./Meiosis.tsx').then((m) => ({ default: m.ComparaMitosisMeiosis })))
const CicloReloj = perezoso(() => import('./CicloCelular.tsx').then((m) => ({ default: m.CicloReloj })))
const CromosomaCompacta = perezoso(() => import('./CicloCelular.tsx').then((m) => ({ default: m.CromosomaCompacta })))
const CitocinesisDiagrama = perezoso(() => import('./CicloCelular.tsx').then((m) => ({ default: m.CitocinesisDiagrama })))
const SemaforosCiclo = perezoso(() => import('./CicloCelular.tsx').then((m) => ({ default: m.SemaforosCiclo })))
const NucleoDiagrama = perezoso(() => import('./CelulaEucOrg.tsx').then((m) => ({ default: m.NucleoDiagrama })))
const CloroplastoDiagrama = perezoso(() => import('./CelulaEucOrg.tsx').then((m) => ({ default: m.CloroplastoDiagrama })))
const LisosomaDiagrama = perezoso(() => import('./CelulaEucOrg.tsx').then((m) => ({ default: m.LisosomaDiagrama })))
const CitoesqueletoDiagrama = perezoso(() => import('./CelulaEucMas.tsx').then((m) => ({ default: m.CitoesqueletoDiagrama })))
const RibosomasDiagrama = perezoso(() => import('./CelulaEucMas.tsx').then((m) => ({ default: m.RibosomasDiagrama })))
const PeroxisomaDiagrama = perezoso(() => import('./CelulaEucMas.tsx').then((m) => ({ default: m.PeroxisomaDiagrama })))
const MatrizParedDiagrama = perezoso(() => import('./CelulaEucMas.tsx').then((m) => ({ default: m.MatrizParedDiagrama })))
const GotaLeeuwenhoek = perezoso(() => import('./GotaLeeuwenhoek.tsx'))
const UniPluri = perezoso(() => import('./UniPluri.tsx'))
const ExploradorCelula = perezoso(() => import('./CelulaEucDiagramas.tsx').then((m) => ({ default: m.ExploradorCelula })))
const RutaProteinaDiagrama = perezoso(() => import('./CelulaEucDiagramas.tsx').then((m) => ({ default: m.RutaProteinaDiagrama })))
const EnergiaCelular = perezoso(() => import('./CelulaEucDiagramas.tsx').then((m) => ({ default: m.EnergiaCelular })))
const MembranaActividades = perezoso(() => import('./MembranaJuegos.tsx'))
const PorteroMembrana = perezoso(() => import('./MembranaJuegos.tsx').then((m) => ({ default: m.PorteroMembrana })))
const Punnett = perezoso(() => import('./Punnett.tsx'))
const SieteCaracteres = perezoso(() => import('./SieteCaracteres.tsx'))
const GenotipoFenotipo = perezoso(() => import('./GenotipoFenotipo.tsx'))
const DosCaracteres = perezoso(() => import('./Dihibrido.tsx').then((m) => ({ default: m.DosCaracteres })))
const CuatroGametos = perezoso(() => import('./Dihibrido.tsx').then((m) => ({ default: m.CuatroGametos })))
const MetodoMendelJuego = perezoso(() => import('./JuegosMendel.tsx').then((m) => ({ default: m.MetodoMendelJuego })))
const DominanteJuego = perezoso(() => import('./JuegosMendel.tsx').then((m) => ({ default: m.DominanteJuego })))
const GenotipoJuego = perezoso(() => import('./JuegosMendel.tsx').then((m) => ({ default: m.GenotipoJuego })))
const ProporcionJuego = perezoso(() => import('./JuegosMendel.tsx').then((m) => ({ default: m.ProporcionJuego })))
const PuroHibridoJuego = perezoso(() => import('./JuegosMendel.tsx').then((m) => ({ default: m.PuroHibridoJuego })))
const GametosJuego = perezoso(() => import('./JuegosMendel.tsx').then((m) => ({ default: m.GametosJuego })))
const ProbabilidadJuego = perezoso(() => import('./JuegosMendel.tsx').then((m) => ({ default: m.ProbabilidadJuego })))
const ComparadorProEu = perezoso(() => import('./TiposCelulas.tsx').then((m) => ({ default: m.ComparadorProEu })))
const ComparadorAnimalVegetal = perezoso(() => import('./TiposCelulas.tsx').then((m) => ({ default: m.ComparadorAnimalVegetal })))
const ExploradorBacterias = perezoso(() => import('./TiposCelulas.tsx').then((m) => ({ default: m.ExploradorBacterias })))
const GaleriaEspecializadas = perezoso(() => import('./TiposCelulas.tsx').then((m) => ({ default: m.GaleriaEspecializadas })))
const MateriaReciclaJuego = perezoso(() => import('./JuegosCiclos.tsx').then((m) => ({ default: m.MateriaReciclaJuego })))
const CicloAguaJuego = perezoso(() => import('./JuegosCiclos.tsx').then((m) => ({ default: m.CicloAguaJuego })))
const CicloCarbonoJuego = perezoso(() => import('./JuegosCiclos.tsx').then((m) => ({ default: m.CicloCarbonoJuego })))
const CicloNitrogenoJuego = perezoso(() => import('./JuegosCiclos.tsx').then((m) => ({ default: m.CicloNitrogenoJuego })))
const CiclosRepasoJuego = perezoso(() => import('./JuegosCiclos.tsx').then((m) => ({ default: m.CiclosRepasoJuego })))
const ViajeCarbono = perezoso(() => import('./ViajeCarbono.tsx'))
const AguaPlanetaJuego = perezoso(() => import('./JuegosAgua.tsx').then((m) => ({ default: m.AguaPlanetaJuego })))
const CuencaJuego = perezoso(() => import('./JuegosAgua.tsx').then((m) => ({ default: m.CuencaJuego })))
const FabricasAguaJuego = perezoso(() => import('./JuegosAgua.tsx').then((m) => ({ default: m.FabricasAguaJuego })))
const HuellaHidricaJuego = perezoso(() => import('./JuegosAgua.tsx').then((m) => ({ default: m.HuellaHidricaJuego })))
const MaquetaCuenca = perezoso(() => import('./MaquetaCuenca.tsx'))
const QueEsSueloJuego = perezoso(() => import('./JuegosSuelo.tsx').then((m) => ({ default: m.QueEsSueloJuego })))
const HorizontesJuego = perezoso(() => import('./JuegosSuelo.tsx').then((m) => ({ default: m.HorizontesJuego })))
const ErosionJuego = perezoso(() => import('./JuegosSuelo.tsx').then((m) => ({ default: m.ErosionJuego })))
const DeforestacionJuego = perezoso(() => import('./JuegosSuelo.tsx').then((m) => ({ default: m.DeforestacionJuego })))
const ConservarSueloJuego = perezoso(() => import('./JuegosSuelo.tsx').then((m) => ({ default: m.ConservarSueloJuego })))
const PerfilSuelo = perezoso(() => import('./PerfilSuelo.tsx'))
const TiempoClimaJuego = perezoso(() => import('./JuegosClima.tsx').then((m) => ({ default: m.TiempoClimaJuego })))
const InvernaderoJuego = perezoso(() => import('./JuegosClima.tsx').then((m) => ({ default: m.InvernaderoJuego })))
const CambioClimaticoJuego = perezoso(() => import('./JuegosClima.tsx').then((m) => ({ default: m.CambioClimaticoJuego })))
const NinoNinaJuego = perezoso(() => import('./JuegosClima.tsx').then((m) => ({ default: m.NinoNinaJuego })))
const MitigarAdaptarJuego = perezoso(() => import('./JuegosClima.tsx').then((m) => ({ default: m.MitigarAdaptarJuego })))
const SimuladorCo2 = perezoso(() => import('./SimuladorCo2.tsx'))
const TermostatoCuerpo = perezoso(() => import('./TermostatoCuerpo.tsx'))
const PulsoEjercicio = perezoso(() => import('./PulsoEjercicio.tsx'))
const RinonAgua = perezoso(() => import('./RinonAgua.tsx'))
const InmunidadRebano = perezoso(() => import('./InmunidadRebano.tsx'))
const TiempoReaccion = perezoso(() => import('./TiempoReaccion.tsx'))
const GlucosaDia = perezoso(() => import('./GlucosaDia.tsx'))
const BrazoPalanca = perezoso(() => import('./BrazoPalanca.tsx'))
const MiSemana = perezoso(() => import('./MiSemana.tsx'))
const SaludDimensionesJuego = perezoso(() => import('./JuegosSalud.tsx').then((m) => ({ default: m.SaludDimensionesJuego })))
const SuenoJuego = perezoso(() => import('./JuegosSalud.tsx').then((m) => ({ default: m.SuenoJuego })))
const PlatoJuego = perezoso(() => import('./JuegosSalud.tsx').then((m) => ({ default: m.PlatoJuego })))
const PrevencionJuego = perezoso(() => import('./JuegosSalud.tsx').then((m) => ({ default: m.PrevencionJuego })))
const SellosJuego = perezoso(() => import('./JuegosSalud.tsx').then((m) => ({ default: m.SellosJuego })))
const ReproductorJuego = perezoso(() => import('./JuegosSalud.tsx').then((m) => ({ default: m.ReproductorJuego })))
const FecundacionJuego = perezoso(() => import('./JuegosSalud.tsx').then((m) => ({ default: m.FecundacionJuego })))
const CicloMenstrualJuego = perezoso(() => import('./JuegosSalud.tsx').then((m) => ({ default: m.CicloMenstrualJuego })))
const EmbarazoJuego = perezoso(() => import('./JuegosSalud.tsx').then((m) => ({ default: m.EmbarazoJuego })))
const SexualidadJuego = perezoso(() => import('./JuegosSalud.tsx').then((m) => ({ default: m.SexualidadJuego })))
const PrevencionRepJuego = perezoso(() => import('./JuegosSalud.tsx').then((m) => ({ default: m.PrevencionRepJuego })))
const EsqueletoFuncionJuego = perezoso(() => import('./JuegosLocomotor.tsx').then((m) => ({ default: m.EsqueletoFuncionJuego })))
const HuesoVivoJuego = perezoso(() => import('./JuegosLocomotor.tsx').then((m) => ({ default: m.HuesoVivoJuego })))
const ArticulacionesJuego = perezoso(() => import('./JuegosLocomotor.tsx').then((m) => ({ default: m.ArticulacionesJuego })))
const MusculosTiposJuego = perezoso(() => import('./JuegosLocomotor.tsx').then((m) => ({ default: m.MusculosTiposJuego })))
const PalancaJuego = perezoso(() => import('./JuegosLocomotor.tsx').then((m) => ({ default: m.PalancaJuego })))
const SarcomeroJuego = perezoso(() => import('./JuegosLocomotor.tsx').then((m) => ({ default: m.SarcomeroJuego })))
const HormonaQueJuego = perezoso(() => import('./JuegosEndocrino.tsx').then((m) => ({ default: m.HormonaQueJuego })))
const GlandulasJuego = perezoso(() => import('./JuegosEndocrino.tsx').then((m) => ({ default: m.GlandulasJuego })))
const DiabetesJuego = perezoso(() => import('./JuegosEndocrino.tsx').then((m) => ({ default: m.DiabetesJuego })))
const EstresJuego = perezoso(() => import('./JuegosEndocrino.tsx').then((m) => ({ default: m.EstresJuego })))
const HormonasCrecimientoJuego = perezoso(() => import('./JuegosEndocrino.tsx').then((m) => ({ default: m.HormonasCrecimientoJuego })))
const NervEndoJuego = perezoso(() => import('./JuegosEndocrino.tsx').then((m) => ({ default: m.NervEndoJuego })))
const NerMapaJuego = perezoso(() => import('./JuegosNervioso.tsx').then((m) => ({ default: m.NerMapaJuego })))
const NeuronaJuego = perezoso(() => import('./JuegosNervioso.tsx').then((m) => ({ default: m.NeuronaJuego })))
const SinapsisJuego = perezoso(() => import('./JuegosNervioso.tsx').then((m) => ({ default: m.SinapsisJuego })))
const ReflejoJuego = perezoso(() => import('./JuegosNervioso.tsx').then((m) => ({ default: m.ReflejoJuego })))
const EncefaloJuego = perezoso(() => import('./JuegosNervioso.tsx').then((m) => ({ default: m.EncefaloJuego })))
const PsicoactivasJuego = perezoso(() => import('./JuegosNervioso.tsx').then((m) => ({ default: m.PsicoactivasJuego })))
const LineasJuego = perezoso(() => import('./JuegosInmune.tsx').then((m) => ({ default: m.LineasJuego })))
const BarrerasJuego = perezoso(() => import('./JuegosInmune.tsx').then((m) => ({ default: m.BarrerasJuego })))
const InnataJuego = perezoso(() => import('./JuegosInmune.tsx').then((m) => ({ default: m.InnataJuego })))
const AnticuerposJuego = perezoso(() => import('./JuegosInmune.tsx').then((m) => ({ default: m.AnticuerposJuego })))
const VacunasJuego = perezoso(() => import('./JuegosInmune.tsx').then((m) => ({ default: m.VacunasJuego })))
const FallasInmuneJuego = perezoso(() => import('./JuegosInmune.tsx').then((m) => ({ default: m.FallasInmuneJuego })))
const ExcOrganosJuego = perezoso(() => import('./JuegosExcrecion.tsx').then((m) => ({ default: m.ExcOrganosJuego })))
const UrinarioJuego = perezoso(() => import('./JuegosExcrecion.tsx').then((m) => ({ default: m.UrinarioJuego })))
const NefronaJuego = perezoso(() => import('./JuegosExcrecion.tsx').then((m) => ({ default: m.NefronaJuego })))
const OrinaJuego = perezoso(() => import('./JuegosExcrecion.tsx').then((m) => ({ default: m.OrinaJuego })))
const PecesAguaJuego = perezoso(() => import('./JuegosExcrecion.tsx').then((m) => ({ default: m.PecesAguaJuego })))
const VentilacionJuego = perezoso(() => import('./JuegosCirculacion.tsx').then((m) => ({ default: m.VentilacionJuego })))
const AlveoloJuego = perezoso(() => import('./JuegosCirculacion.tsx').then((m) => ({ default: m.AlveoloJuego })))
const CorazonJuego = perezoso(() => import('./JuegosCirculacion.tsx').then((m) => ({ default: m.CorazonJuego })))
const VasosJuego = perezoso(() => import('./JuegosCirculacion.tsx').then((m) => ({ default: m.VasosJuego })))
const SangreCompJuego = perezoso(() => import('./JuegosCirculacion.tsx').then((m) => ({ default: m.SangreCompJuego })))
const RespAnimalesJuego = perezoso(() => import('./JuegosCirculacion.tsx').then((m) => ({ default: m.RespAnimalesJuego })))
const NutrientesJuego = perezoso(() => import('./JuegosDigestion.tsx').then((m) => ({ default: m.NutrientesJuego })))
const DigRecorridoJuego = perezoso(() => import('./JuegosDigestion.tsx').then((m) => ({ default: m.DigRecorridoJuego })))
const DigMecanicaJuego = perezoso(() => import('./JuegosDigestion.tsx').then((m) => ({ default: m.DigMecanicaJuego })))
const DigAbsorcionJuego = perezoso(() => import('./JuegosDigestion.tsx').then((m) => ({ default: m.DigAbsorcionJuego })))
const DigAnimalesJuego = perezoso(() => import('./JuegosDigestion.tsx').then((m) => ({ default: m.DigAnimalesJuego })))
const HomeoEquilibrioJuego = perezoso(() => import('./JuegosHomeostasis.tsx').then((m) => ({ default: m.HomeoEquilibrioJuego })))
const HomeoAsaJuego = perezoso(() => import('./JuegosHomeostasis.tsx').then((m) => ({ default: m.HomeoAsaJuego })))
const HomeoTemperaturaJuego = perezoso(() => import('./JuegosHomeostasis.tsx').then((m) => ({ default: m.HomeoTemperaturaJuego })))
const HomeoAguaJuego = perezoso(() => import('./JuegosHomeostasis.tsx').then((m) => ({ default: m.HomeoAguaJuego })))
const HomeoGlucosaJuego = perezoso(() => import('./JuegosHomeostasis.tsx').then((m) => ({ default: m.HomeoGlucosaJuego })))
const HomeoSistemasJuego = perezoso(() => import('./JuegosHomeostasis.tsx').then((m) => ({ default: m.HomeoSistemasJuego })))
const QueEsContaminacionJuego = perezoso(() => import('./JuegosContaminacion.tsx').then((m) => ({ default: m.QueEsContaminacionJuego })))
const AguaContaminadaJuego = perezoso(() => import('./JuegosContaminacion.tsx').then((m) => ({ default: m.AguaContaminadaJuego })))
const AireContaminadoJuego = perezoso(() => import('./JuegosContaminacion.tsx').then((m) => ({ default: m.AireContaminadoJuego })))
const MercurioJuego = perezoso(() => import('./JuegosContaminacion.tsx').then((m) => ({ default: m.MercurioJuego })))
const EutrofizacionJuego = perezoso(() => import('./JuegosContaminacion.tsx').then((m) => ({ default: m.EutrofizacionJuego })))
const PlasticosJuego = perezoso(() => import('./JuegosContaminacion.tsx').then((m) => ({ default: m.PlasticosJuego })))
const RioContaminado = perezoso(() => import('./RioContaminado.tsx'))
const RecursosJuego = perezoso(() => import('./JuegosRecursos.tsx').then((m) => ({ default: m.RecursosJuego })))
const HidroelectricaJuego = perezoso(() => import('./JuegosRecursos.tsx').then((m) => ({ default: m.HidroelectricaJuego })))
const RepresasJuego = perezoso(() => import('./JuegosRecursos.tsx').then((m) => ({ default: m.RepresasJuego })))
const FuentesEnergiaJuego = perezoso(() => import('./JuegosRecursos.tsx').then((m) => ({ default: m.FuentesEnergiaJuego })))
const HuellaEcologicaJuego = perezoso(() => import('./JuegosRecursos.tsx').then((m) => ({ default: m.HuellaEcologicaJuego })))
const MezclaElectrica = perezoso(() => import('./MezclaElectrica.tsx'))
const ResiduosJuego = perezoso(() => import('./JuegosResiduos.tsx').then((m) => ({ default: m.ResiduosJuego })))
const LasRJuego = perezoso(() => import('./JuegosResiduos.tsx').then((m) => ({ default: m.LasRJuego })))
const SepararJuego = perezoso(() => import('./JuegosResiduos.tsx').then((m) => ({ default: m.SepararJuego })))
const CompostajeJuego = perezoso(() => import('./JuegosResiduos.tsx').then((m) => ({ default: m.CompostajeJuego })))
const EconomiaCircularJuego = perezoso(() => import('./JuegosResiduos.tsx').then((m) => ({ default: m.EconomiaCircularJuego })))
const Canecas = perezoso(() => import('./Canecas.tsx'))
const EsMateriaJuego = perezoso(() => import('./JuegosQueEsQuimica.tsx').then((m) => ({ default: m.EsMateriaJuego })))
const QueCienciaJuego = perezoso(() => import('./JuegosQueEsQuimica.tsx').then((m) => ({ default: m.QueCienciaJuego })))
const QuimicaCampoJuego = perezoso(() => import('./JuegosQueEsQuimica.tsx').then((m) => ({ default: m.QuimicaCampoJuego })))
const LabSeguroJuego = perezoso(() => import('./JuegosQueEsQuimica.tsx').then((m) => ({ default: m.LabSeguroJuego })))
const MasaVolumenJuego = perezoso(() => import('./JuegosPropiedades.tsx').then((m) => ({ default: m.MasaVolumenJuego })))
const FlotaHundeJuego = perezoso(() => import('./JuegosPropiedades.tsx').then((m) => ({ default: m.FlotaHundeJuego })))
const QuePropiedadJuego = perezoso(() => import('./JuegosPropiedades.tsx').then((m) => ({ default: m.QuePropiedadJuego })))
const HierveJuego = perezoso(() => import('./JuegosPropiedades.tsx').then((m) => ({ default: m.HierveJuego })))
const EstadoJuego = perezoso(() => import('./JuegosEstados.tsx').then((m) => ({ default: m.EstadoJuego })))
const CambioEstadoJuego = perezoso(() => import('./JuegosEstados.tsx').then((m) => ({ default: m.CambioEstadoJuego })))
const MesetaJuego = perezoso(() => import('./JuegosEstados.tsx').then((m) => ({ default: m.MesetaJuego })))
const ParticulasTemperatura = perezoso(() => import('./ParticulasTemperatura.tsx'))
const FisicoQuimicoJuego = perezoso(() => import('./JuegosCambios.tsx').then((m) => ({ default: m.FisicoQuimicoJuego })))
const SenalQuimicaJuego = perezoso(() => import('./JuegosCambios.tsx').then((m) => ({ default: m.SenalJuego })))
const PropiedadFQJuego = perezoso(() => import('./JuegosCambios.tsx').then((m) => ({ default: m.PropiedadFQJuego })))
const ElementoCompuestoJuego = perezoso(() => import('./JuegosClasificacion.tsx').then((m) => ({ default: m.ElementoCompuestoJuego })))
const HomoHeteroJuego = perezoso(() => import('./JuegosClasificacion.tsx').then((m) => ({ default: m.HomoHeteroJuego })))
const DondeVaJuego = perezoso(() => import('./JuegosClasificacion.tsx').then((m) => ({ default: m.DondeVaJuego })))
const ArbolMateria = perezoso(() => import('./ArbolMateria.tsx'))
const SepararHeteroJuego = perezoso(() => import('./JuegosSeparacion.tsx').then((m) => ({ default: m.SepararHeteroJuego })))
const SepararHomoJuego = perezoso(() => import('./JuegosSeparacion.tsx').then((m) => ({ default: m.SepararHomoJuego })))
const CafeSeparaJuego = perezoso(() => import('./JuegosSeparacion.tsx').then((m) => ({ default: m.CafeSeparaJuego })))
const DemocritoJuego = perezoso(() => import('./JuegosModelosAtomicos.tsx').then((m) => ({ default: m.DemocritoJuego })))
const DaltonJuego = perezoso(() => import('./JuegosModelosAtomicos.tsx').then((m) => ({ default: m.DaltonJuego })))
const ThomsonJuego = perezoso(() => import('./JuegosModelosAtomicos.tsx').then((m) => ({ default: m.ThomsonJuego })))
const RutherfordJuego = perezoso(() => import('./JuegosModelosAtomicos.tsx').then((m) => ({ default: m.RutherfordJuego })))
const BohrJuego = perezoso(() => import('./JuegosModelosAtomicos.tsx').then((m) => ({ default: m.BohrJuego })))
const NubeJuego = perezoso(() => import('./JuegosModelosAtomicos.tsx').then((m) => ({ default: m.NubeJuego })))
const ChadwickJuego = perezoso(() => import('./JuegosModelosAtomicos.tsx').then((m) => ({ default: m.ChadwickJuego })))
const LaminaOro = perezoso(() => import('./LaminaOro.tsx'))
const ArmaAtomo = perezoso(() => import('./ArmaAtomo.tsx'))
const LlenaOrbitales = perezoso(() => import('./LlenaOrbitales.tsx'))
const TablaPeriodica = perezoso(() => import('./TablaPeriodica.tsx'))
const MapaCalor = perezoso(() => import('./MapaCalor.tsx'))
const ArmaLewis = perezoso(() => import('./ArmaLewis.tsx'))
const GeometriaVsepr = perezoso(() => import('./GeometriaVsepr.tsx'))
const VidaMedia = perezoso(() => import('./VidaMedia.tsx'))
const TiposRadiacionJuego = perezoso(() => import('./JuegosRadiactividad.tsx').then((m) => ({ default: m.TiposRadiacionJuego })))
const VidaMediaJuego = perezoso(() => import('./JuegosRadiactividad.tsx').then((m) => ({ default: m.VidaMediaJuego })))
const UsosNuclearesJuego = perezoso(() => import('./JuegosRadiactividad.tsx').then((m) => ({ default: m.UsosNuclearesJuego })))
const ProteccionJuego = perezoso(() => import('./JuegosRadiactividad.tsx').then((m) => ({ default: m.ProteccionJuego })))
const CalculadoraOxidacion = perezoso(() => import('./CalculadoraOxidacion.tsx'))
const OxidacionSignoJuego = perezoso(() => import('./JuegosOxidacion.tsx').then((m) => ({ default: m.OxidacionSignoJuego })))
const ReglasOxidacionJuego = perezoso(() => import('./JuegosOxidacion.tsx').then((m) => ({ default: m.ReglasOxidacionJuego })))
const CalculaOxidacionJuego = perezoso(() => import('./JuegosOxidacion.tsx').then((m) => ({ default: m.CalculaOxidacionJuego })))
const IonOxidacionJuego = perezoso(() => import('./JuegosOxidacion.tsx').then((m) => ({ default: m.IonOxidacionJuego })))
const FormadorOxidos = perezoso(() => import('./FormadorOxidos.tsx'))
const FuncionesJuego = perezoso(() => import('./JuegosNomenclatura.tsx').then((m) => ({ default: m.FuncionesJuego })))
const FormulaOxidosJuego = perezoso(() => import('./JuegosNomenclatura.tsx').then((m) => ({ default: m.FormulaOxidosJuego })))
const SistemaNombreJuego = perezoso(() => import('./JuegosNomenclatura.tsx').then((m) => ({ default: m.SistemaNombreJuego })))
const HidroxidosJuego = perezoso(() => import('./JuegosNomenclatura.tsx').then((m) => ({ default: m.HidroxidosJuego })))
const FabricaCompuestos = perezoso(() => import('./FabricaCompuestos.tsx'))
const HidracidosJuego = perezoso(() => import('./JuegosAcidosSales.tsx').then((m) => ({ default: m.HidracidosJuego })))
const OsoIcoJuego = perezoso(() => import('./JuegosAcidosSales.tsx').then((m) => ({ default: m.OsoIcoJuego })))
const AnionesJuego = perezoso(() => import('./JuegosAcidosSales.tsx').then((m) => ({ default: m.AnionesJuego })))
const SalesJuego = perezoso(() => import('./JuegosAcidosSales.tsx').then((m) => ({ default: m.SalesJuego })))
const PartesEcuacionJuego = perezoso(() => import('./JuegosReacciones.tsx').then((m) => ({ default: m.PartesEcuacionJuego })))
const SintesisDescomposicionJuego = perezoso(() => import('./JuegosReacciones.tsx').then((m) => ({ default: m.SintesisDescomposicionJuego })))
const DesplazamientoJuego = perezoso(() => import('./JuegosReacciones.tsx').then((m) => ({ default: m.DesplazamientoJuego })))
const TiposReaccionJuego = perezoso(() => import('./JuegosReacciones.tsx').then((m) => ({ default: m.TiposReaccionJuego })))
const ExoEndoJuego = perezoso(() => import('./JuegosReacciones.tsx').then((m) => ({ default: m.ExoEndoJuego })))
const BalanzaEcuaciones = perezoso(() => import('./BalanzaEcuaciones.tsx'))
const BalanceadaJuego = perezoso(() => import('./JuegosBalanceo.tsx').then((m) => ({ default: m.BalanceadaJuego })))
const CoeficienteJuego = perezoso(() => import('./JuegosBalanceo.tsx').then((m) => ({ default: m.CoeficienteJuego })))
const OxidaReduceJuego = perezoso(() => import('./JuegosBalanceo.tsx').then((m) => ({ default: m.OxidaReduceJuego })))
const FabricaFeS = perezoso(() => import('./FabricaFeS.tsx'))
const MasaCambiaJuego = perezoso(() => import('./JuegosLeyes.tsx').then((m) => ({ default: m.MasaCambiaJuego })))
const ProporcionAguaJuego = perezoso(() => import('./JuegosLeyes.tsx').then((m) => ({ default: m.ProporcionAguaJuego })))
const CualLeyJuego = perezoso(() => import('./JuegosLeyes.tsx').then((m) => ({ default: m.CualLeyJuego })))
const ConvertidorMol = perezoso(() => import('./ConvertidorMol.tsx'))
const CajaGas = perezoso(() => import('./CajaGas.tsx'))
const PistonGas = perezoso(() => import('./PistonGas.tsx'))
const OllaEbullicion = perezoso(() => import('./OllaEbullicion.tsx'))
const LabSoluciones = perezoso(() => import('./LabSoluciones.tsx'))
const PreparadorSoluciones = perezoso(() => import('./PreparadorSoluciones.tsx'))
const ReactorColisiones = perezoso(() => import('./ReactorColisiones.tsx'))
const BalancinChatelier = perezoso(() => import('./BalancinChatelier.tsx'))
const EscalaPh = perezoso(() => import('./EscalaPh.tsx'))
const CalculadoraColigativa = perezoso(() => import('./CalculadoraColigativa.tsx'))
const ColigativaJuego = perezoso(() => import('./JuegosColigativas.tsx').then((m) => ({ default: m.ColigativaJuego })))
const CrioscopiaJuego = perezoso(() => import('./JuegosColigativas.tsx').then((m) => ({ default: m.CrioscopiaJuego })))
const OsmosisJuego = perezoso(() => import('./JuegosColigativas.tsx').then((m) => ({ default: m.OsmosisJuego })))
const AcidoOBaseJuego = perezoso(() => import('./JuegosAcidosBases.tsx').then((m) => ({ default: m.AcidoOBaseJuego })))
const PhJuego = perezoso(() => import('./JuegosAcidosBases.tsx').then((m) => ({ default: m.PhJuego })))
const IndicadorJuego = perezoso(() => import('./JuegosAcidosBases.tsx').then((m) => ({ default: m.IndicadorJuego })))
const SueloPhJuego = perezoso(() => import('./JuegosAcidosBases.tsx').then((m) => ({ default: m.SueloPhJuego })))
const FuerteDebilJuego = perezoso(() => import('./JuegosAcidosBases.tsx').then((m) => ({ default: m.FuerteDebilJuego })))
const BronstedJuego = perezoso(() => import('./JuegosAcidosBases.tsx').then((m) => ({ default: m.BronstedJuego })))
const ReversibleJuego = perezoso(() => import('./JuegosEquilibrio.tsx').then((m) => ({ default: m.ReversibleJuego })))
const EquilibrioJuego = perezoso(() => import('./JuegosEquilibrio.tsx').then((m) => ({ default: m.EquilibrioJuego })))
const ChatelierJuego = perezoso(() => import('./JuegosEquilibrio.tsx').then((m) => ({ default: m.ChatelierJuego })))
const KcJuego = perezoso(() => import('./JuegosEquilibrio.tsx').then((m) => ({ default: m.KcJuego })))
const EquilibrioVidaJuego = perezoso(() => import('./JuegosEquilibrio.tsx').then((m) => ({ default: m.EquilibrioVidaJuego })))
const RapidaLentaJuego = perezoso(() => import('./JuegosCinetica.tsx').then((m) => ({ default: m.RapidaLentaJuego })))
const MasRapidoJuego = perezoso(() => import('./JuegosCinetica.tsx').then((m) => ({ default: m.MasRapidoJuego })))
const ColisionJuego = perezoso(() => import('./JuegosCinetica.tsx').then((m) => ({ default: m.ColisionJuego })))
const ActivacionJuego = perezoso(() => import('./JuegosCinetica.tsx').then((m) => ({ default: m.ActivacionJuego })))
const ConservarAlimentosJuego = perezoso(() => import('./JuegosCinetica.tsx').then((m) => ({ default: m.ConservarAlimentosJuego })))
const ConcentradaJuego = perezoso(() => import('./JuegosConcentracion.tsx').then((m) => ({ default: m.ConcentradaJuego })))
const PorcentajeJuego = perezoso(() => import('./JuegosConcentracion.tsx').then((m) => ({ default: m.PorcentajeJuego })))
const PpmJuego = perezoso(() => import('./JuegosConcentracion.tsx').then((m) => ({ default: m.PpmJuego })))
const MolaridadJuego = perezoso(() => import('./JuegosConcentracion.tsx').then((m) => ({ default: m.MolaridadJuego })))
const DilucionJuego = perezoso(() => import('./JuegosConcentracion.tsx').then((m) => ({ default: m.DilucionJuego })))
const NormalidadJuego = perezoso(() => import('./JuegosConcentracion.tsx').then((m) => ({ default: m.NormalidadJuego })))
const EtiquetaJuego = perezoso(() => import('./JuegosConcentracion.tsx').then((m) => ({ default: m.EtiquetaJuego })))
const SeDisuelveJuego = perezoso(() => import('./JuegosSoluciones.tsx').then((m) => ({ default: m.SeDisuelveJuego })))
const SaturacionJuego = perezoso(() => import('./JuegosSoluciones.tsx').then((m) => ({ default: m.SaturacionJuego })))
const FactoresSolubilidadJuego = perezoso(() => import('./JuegosSoluciones.tsx').then((m) => ({ default: m.FactoresSolubilidadJuego })))
const CurvaJuego = perezoso(() => import('./JuegosSoluciones.tsx').then((m) => ({ default: m.CurvaJuego })))
const ColoideJuego = perezoso(() => import('./JuegosSoluciones.tsx').then((m) => ({ default: m.ColoideJuego })))
const EnlacePuenteJuego = perezoso(() => import('./JuegosAguaLiquidos.tsx').then((m) => ({ default: m.EnlacePuenteJuego })))
const TensionJuego = perezoso(() => import('./JuegosAguaLiquidos.tsx').then((m) => ({ default: m.TensionJuego })))
const CalorAguaJuego = perezoso(() => import('./JuegosAguaLiquidos.tsx').then((m) => ({ default: m.CalorAguaJuego })))
const HieloJuego = perezoso(() => import('./JuegosAguaLiquidos.tsx').then((m) => ({ default: m.HieloJuego })))
const EbullicionJuego = perezoso(() => import('./JuegosAguaLiquidos.tsx').then((m) => ({ default: m.EbullicionJuego })))
const SolidoJuego = perezoso(() => import('./JuegosAguaLiquidos.tsx').then((m) => ({ default: m.SolidoJuego })))
const BoyleJuego = perezoso(() => import('./JuegosLeyesGases.tsx').then((m) => ({ default: m.BoyleJuego })))
const CharlesJuego = perezoso(() => import('./JuegosLeyesGases.tsx').then((m) => ({ default: m.CharlesJuego })))
const GayLussacJuego = perezoso(() => import('./JuegosLeyesGases.tsx').then((m) => ({ default: m.GayLussacJuego })))
const CualLeyGasJuego = perezoso(() => import('./JuegosLeyesGases.tsx').then((m) => ({ default: m.CualLeyGasJuego })))
const AvogadroJuego = perezoso(() => import('./JuegosLeyesGases.tsx').then((m) => ({ default: m.AvogadroJuego })))
const GasIdealJuego = perezoso(() => import('./JuegosLeyesGases.tsx').then((m) => ({ default: m.GasIdealJuego })))
const PropiedadGasJuego = perezoso(() => import('./JuegosGases.tsx').then((m) => ({ default: m.PropiedadGasJuego })))
const VariableGasJuego = perezoso(() => import('./JuegosGases.tsx').then((m) => ({ default: m.VariableGasJuego })))
const KelvinJuego = perezoso(() => import('./JuegosGases.tsx').then((m) => ({ default: m.KelvinJuego })))
const UnidadesPresionJuego = perezoso(() => import('./JuegosGases.tsx').then((m) => ({ default: m.UnidadesPresionJuego })))
const AlturaPresionJuego = perezoso(() => import('./JuegosGases.tsx').then((m) => ({ default: m.AlturaPresionJuego })))
const UnidadContarJuego = perezoso(() => import('./JuegosMol.tsx').then((m) => ({ default: m.UnidadContarJuego })))
const MasaMolarJuego = perezoso(() => import('./JuegosMol.tsx').then((m) => ({ default: m.MasaMolarJuego })))
const ConversionJuego = perezoso(() => import('./JuegosMol.tsx').then((m) => ({ default: m.ConversionJuego })))
const EmpiricaJuego = perezoso(() => import('./JuegosMol.tsx').then((m) => ({ default: m.EmpiricaJuego })))
const ReactivoLimite = perezoso(() => import('./ReactivoLimite.tsx'))
const MolMolJuego = perezoso(() => import('./JuegosEstequiometria.tsx').then((m) => ({ default: m.MolMolJuego })))
const MasaMasaJuego = perezoso(() => import('./JuegosEstequiometria.tsx').then((m) => ({ default: m.MasaMasaJuego })))
const LimiteJuego = perezoso(() => import('./JuegosEstequiometria.tsx').then((m) => ({ default: m.LimiteJuego })))
const IntraInterJuego = perezoso(() => import('./JuegosFuerzas.tsx').then((m) => ({ default: m.IntraInterJuego })))
const GeometriaJuego = perezoso(() => import('./JuegosFuerzas.tsx').then((m) => ({ default: m.GeometriaJuego })))
const MoleculaPolarJuego = perezoso(() => import('./JuegosFuerzas.tsx').then((m) => ({ default: m.MoleculaPolarJuego })))
const FuerzaJuego = perezoso(() => import('./JuegosFuerzas.tsx').then((m) => ({ default: m.FuerzaJuego })))
const DisuelveJuego = perezoso(() => import('./JuegosFuerzas.tsx').then((m) => ({ default: m.DisuelveJuego })))
const OctetoJuego = perezoso(() => import('./JuegosEnlace.tsx').then((m) => ({ default: m.OctetoJuego })))
const TipoEnlaceJuego = perezoso(() => import('./JuegosEnlace.tsx').then((m) => ({ default: m.TipoEnlaceJuego })))
const PolarJuego = perezoso(() => import('./JuegosEnlace.tsx').then((m) => ({ default: m.PolarJuego })))
const LewisJuego = perezoso(() => import('./JuegosEnlace.tsx').then((m) => ({ default: m.LewisJuego })))
const RadioJuego = perezoso(() => import('./JuegosPeriodicas.tsx').then((m) => ({ default: m.RadioJuego })))
const IonizacionJuego = perezoso(() => import('./JuegosPeriodicas.tsx').then((m) => ({ default: m.IonizacionJuego })))
const ElectronegatividadJuego = perezoso(() => import('./JuegosPeriodicas.tsx').then((m) => ({ default: m.ElectronegatividadJuego })))
const MetalicoJuego = perezoso(() => import('./JuegosPeriodicas.tsx').then((m) => ({ default: m.MetalicoJuego })))
const HistoriaTablaJuego = perezoso(() => import('./JuegosTabla.tsx').then((m) => ({ default: m.HistoriaTablaJuego })))
const GrupoPeriodoJuego = perezoso(() => import('./JuegosTabla.tsx').then((m) => ({ default: m.GrupoPeriodoJuego })))
const MetalJuego = perezoso(() => import('./JuegosTabla.tsx').then((m) => ({ default: m.MetalJuego })))
const FamiliaJuego = perezoso(() => import('./JuegosTabla.tsx').then((m) => ({ default: m.FamiliaJuego })))
const ColombiaElementosJuego = perezoso(() => import('./JuegosTabla.tsx').then((m) => ({ default: m.ColombiaElementosJuego })))
const CapasElectronesJuego = perezoso(() => import('./JuegosElectrones.tsx').then((m) => ({ default: m.CapasElectronesJuego })))
const MoellerJuego = perezoso(() => import('./JuegosElectrones.tsx').then((m) => ({ default: m.MoellerJuego })))
const HundJuego = perezoso(() => import('./JuegosElectrones.tsx').then((m) => ({ default: m.HundJuego })))
const CuanticosJuego = perezoso(() => import('./JuegosElectrones.tsx').then((m) => ({ default: m.CuanticosJuego })))
const ParticulasJuego = perezoso(() => import('./JuegosAtomoDentro.tsx').then((m) => ({ default: m.ParticulasJuego })))
const NumeroAtomicoJuego = perezoso(() => import('./JuegosAtomoDentro.tsx').then((m) => ({ default: m.NumeroAtomicoJuego })))
const IonJuego = perezoso(() => import('./JuegosAtomoDentro.tsx').then((m) => ({ default: m.IonJuego })))
const IsotopoJuego = perezoso(() => import('./JuegosAtomoDentro.tsx').then((m) => ({ default: m.IsotopoJuego })))
const AmenazaVulnerabilidadJuego = perezoso(() => import('./JuegosRiesgo.tsx').then((m) => ({ default: m.AmenazaVulnerabilidadJuego })))
const AmenazasColombiaJuego = perezoso(() => import('./JuegosRiesgo.tsx').then((m) => ({ default: m.AmenazasColombiaJuego })))
const ArmeroJuego = perezoso(() => import('./JuegosRiesgo.tsx').then((m) => ({ default: m.ArmeroJuego })))
const AntesDuranteDespuesJuego = perezoso(() => import('./JuegosRiesgo.tsx').then((m) => ({ default: m.AntesDuranteDespuesJuego })))
const PlanEscolarJuego = perezoso(() => import('./JuegosRiesgo.tsx').then((m) => ({ default: m.PlanEscolarJuego })))
const RiesgoVereda = perezoso(() => import('./RiesgoVereda.tsx'))
const DesarrolloSostenibleJuego = perezoso(() => import('./JuegosSostenibilidad.tsx').then((m) => ({ default: m.DesarrolloSostenibleJuego })))
const OdsJuego = perezoso(() => import('./JuegosSostenibilidad.tsx').then((m) => ({ default: m.OdsJuego })))
const PraeJuego = perezoso(() => import('./JuegosSostenibilidad.tsx').then((m) => ({ default: m.PraeJuego })))
const ProyectoAulaJuego = perezoso(() => import('./JuegosSostenibilidad.tsx').then((m) => ({ default: m.ProyectoAulaJuego })))
const ParticipacionJuego = perezoso(() => import('./JuegosSostenibilidad.tsx').then((m) => ({ default: m.ParticipacionJuego })))
const ArbolProblemas = perezoso(() => import('./ArbolProblemas.tsx'))

export const DIAGRAMAS: Record<string, ComponentType> = {
  ...DIAGRAMAS_ORGANICA,
  'corcho-hooke': CorchoHooke,
  'gota-leeuwenhoek': GotaLeeuwenhoek,
  // un diagrama por nivel, que abre el diagrama anidado ya posicionado en ese nivel
  ...Object.fromEntries(NIVELES.map((n, i) => [`nivel-${n.id}`, () => <NivelesOrganizacion inicial={i} />])),
  'niveles-juego': NivelesJuego,
  // subtema 1.3: el diagrama abre ya posicionado en un paso, o en el juego de clasificar
  'uni-paso-0': () => <UniPluri paso={0} />,
  'uni-paso-1': () => <UniPluri paso={1} />,
  'uni-paso-2': () => <UniPluri paso={2} />,
  'uni-paso-3': () => <UniPluri paso={3} />,
  'uni-paso-4': () => <UniPluri paso={4} />,
  'uni-clasifica': () => <UniPluri modo="clasifica" />,
  // subtema 2: tipos de células
  'comparador-pro-eu': () => <ComparadorProEu />,
  'clasifica-pro-eu': () => <ComparadorProEu modo="clasifica" />,
  'comparador-animal-vegetal': () => <ComparadorAnimalVegetal />,
  'clasifica-animal-vegetal': () => <ComparadorAnimalVegetal modo="clasifica" />,
  'explorador-bacterias': () => <ExploradorBacterias />,
  'bacterias-donde-viven': () => <ExploradorBacterias modo="donde" />,
  'galeria-especializadas': GaleriaEspecializadas,
  // subtema 3: célula eucariota
  'explorador-celula': () => <ExploradorCelula />,
  'celula-quien-hace': () => <ExploradorCelula modo="une" />,
  'ruta-proteina': () => <RutaProteinaDiagrama />,
  'ruta-proteina-pasos': () => <RutaProteinaDiagrama modo="ordena" />,
  'energia-celular': EnergiaCelular,
  'membrana-transporte': () => <MembranaActividades />,
  'membrana-explora': () => <MembranaActividades sinJuego />,
  'membrana-juego': PorteroMembrana,
  'celula-urgencias': CelulaUrgencias,
  'arma-celula': ArmaCelula,
  'carrera-proteina': CarreraProteina,
  'lisosoma-juego': LisosomaJuego,
  'citoplasma-juego': CitoplasmaJuego,
  'citoesqueleto-juego': CitoesqueletoJuego,
  'ribosoma-juego': RibosomaJuego,
  'peroxisoma-juego': PeroxisomaJuego,
  'pared-juego': ParedMatrizJuego,
  'mitocondria-juego': MitocondriaJuego,
  'nucleo-juego': NucleoJuego,
  'comparador-rotulado': ComparadorRotulado,
  'descubridores-juego': DescubridoresJuego,
  'unipluri-juego': UniPluriJuego,
  'proeu-juego': ProEuJuego,
  'animal-vegetal-juego': AnimalVegetalJuego,
  'ciclo-juego': CicloJuego,
  'diploide-juego': DiploideJuego,
  'metabolismo-juego': MetabolismoJuego,
  'tejidos-vegetales-juego': TejidosVegetalesJuego,
  'sistemas-juego': SistemasJuego,
  'fotoresp-juego': FotoRespJuego,
  'enfoca-muestra': EnfocaMuestra,
  'repro-unicelulares-juego': ReproUnicelularesJuego,
  'repro-plantas-juego': ReproPlantasJuego,
  'repro-animales-juego': ReproAnimalesJuego,
  'partes-microscopio-juego': PartesMicroscopioJuego,
  'aumento-juego': AumentoJuego,
  'optico-electronico-juego': OpticoElectronicoJuego,
  // área 2 · herencia mendeliana
  punnett: () => <Punnett modo="mono" />,
  'siete-caracteres': SieteCaracteres,
  'genotipo-fenotipo': GenotipoFenotipo,
  'dos-caracteres': DosCaracteres,
  'cuatro-gametos': CuatroGametos,
  'punnett-prueba': () => <Punnett modo="prueba" />,
  'punnett-dihibrido': () => <Punnett modo="di" />,
  'metodo-mendel-juego': MetodoMendelJuego,
  'dominante-juego': DominanteJuego,
  'genotipo-juego': GenotipoJuego,
  'proporcion-juego': ProporcionJuego,
  'puro-hibrido-juego': PuroHibridoJuego,
  'gametos-juego': GametosJuego,
  'probabilidad-juego': ProbabilidadJuego,
  // revisión del área 1: juegos para las fichas que no tenían «Juega»
  'atp-juego': AtpJuego,
  'celulas-madre-juego': CelulasMadreJuego,
  'citocinesis-juego': CitocinesisJuego,
  'colonias-juego': ColoniasJuego,
  'control-ciclo-juego': ControlCicloJuego,
  'cromatina-juego': CromatinaJuego,
  'cuantos-cromosomas-juego': CuantosCromosomasJuego,
  'diferenciacion-juego': DiferenciacionJuego,
  'dividirse-juego': ParaQueDividirseJuego,
  'endosimbiosis-juego': EndosimbiosisJuego,
  'especializadas-juego': EspecializadasJuego,
  'eucariotas-juego': EucariotasJuego,
  'hooke-leeu-juego': HookeLeeuJuego,
  'griffith-juego': GriffithJuego,
  'avery-juego': AveryJuego,
  'hershey-juego': HersheyChaseJuego,
  'miescher-juego': MiescherJuego,
  'foto51-juego': Foto51Juego,
  'piezas-helice-juego': PiezasDobleHeliceJuego,
  'redescubrimiento-juego': RedescubrimientoJuego,
  'morgan-juego': MorganJuego,
  'chargaff-juego': ChargaffJuego,
  'meselson-juego': MeselsonJuego,
  'codigo-juego': CodigoJuego,
  'genoma-juego': GenomaJuego,
  'crispr-juego': CrisprJuego,
  'mendel-vida-juego': MendelVidaJuego,
  'arma-helice': ArmaHelice,
  'donde-adn-juego': DondeEstaJuego,
  'nucleotido-juego': NucleotidoJuego,
  'pareja-base-juego': ParejaBaseJuego,
  'adn-arn-juego': AdnArnJuego,
  'cromosomas-juego': CromosomasJuego,
  'gen-alelo-juego': GenAleloJuego,
  'para-que-copiar-juego': ParaQueCopiarJuego,
  'horquilla-juego': HorquillaJuego,
  'modelos-replicacion-juego': ModelosJuego,
  'enzimas-replicacion-juego': EnzimasJuego,
  'errores-replicacion-juego': ErroresJuego,
  'dogma-juego': DogmaJuego,
  'transcripcion-juego': TranscripcionJuego,
  'codigo-genetico-juego': CodigoGeneticoJuego,
  'traduccion-juego': TraduccionJuego,
  'regulacion-juego': RegulacionJuego,
  'splicing-juego': SplicingJuego,
  'rueda-codones': RuedaCodones,
  transcribe: () => <ArmaHelice arn />,
  'punnett-incompleta': () => <PunnettNoMendel modo="incompleta" />,
  'punnett-sangre': () => <PunnettNoMendel modo="sangre" />,
  'punnett-ligado': () => <PunnettNoMendel modo="ligado" />,
  'incompleta-juego': IncompletaJuego,
  'codominancia-juego': CodominanciaJuego,
  'sangre-juego': SangreJuego,
  'ligada-juego': LigadaJuego,
  'genealogia-juego': GenealogiaJuego,
  'poligenica-juego': PoligenicaJuego,
  'muta-gen': MutaGen,
  'que-es-mutacion-juego': QueEsMutacionJuego,
  'puntuales-juego': PuntualesJuego,
  'efectos-juego': EfectosJuego,
  'numericas-juego': NumericasJuego,
  'cromosomicas-juego': CromosomicasJuego,
  'variacion-juego': VariacionJuego,
  'pcr-ciclos': PcrCiclos,
  'biotec-que-juego': BiotecQueJuego,
  'insulina-juego': InsulinaJuego,
  'pcr-juego': PcrJuego,
  'transgenico-juego': TransgenicoJuego,
  'edicion-juego': EdicionJuego,
  'debate-juego': DebateJuego,
  'clonacion-juego': ClonacionJuego,
  'fiv-juego': FivJuego,
  'terapia-genica-juego': TerapiaGenicaJuego,
  'ecologia-que-juego': EcologiaQueJuego,
  'niveles-ecologicos-juego': NivelesEcologicosJuego,
  'habitat-nicho-juego': HabitatNichoJuego,
  'factores-juego': FactoresJuego,
  'pisos-juego': PisosJuego,
  'ecosistemas-co-juego': EcosistemasColombiaJuego,
  'tolerancia-juego': ToleranciaJuego,
  'pisos-termicos': PisosTermicos,
  'red-trofica': RedTrofica,
  'productores-juego': ProductoresJuego,
  'cadena-juego': CadenaJuego,
  'red-juego': RedJuego,
  'piramide-juego': PiramideJuego,
  'intra-juego': IntraJuego,
  'depredacion-juego': DepredacionJuego,
  'simbiosis-juego': SimbiosisJuego,
  'simulador-poblaciones': SimuladorPoblaciones,
  'densidad-juego': DensidadJuego,
  'crecimiento-juego': CrecimientoJuego,
  'depredador-presa-juego': DepredadorPresaJuego,
  'sucesion-primaria-juego': SucesionPrimariaJuego,
  'sucesion-secundaria-juego': SucesionSecundariaJuego,
  'perturbaciones-juego': PerturbacionesJuego,
  'biodiv-niveles-juego': BiodiversidadNivelesJuego,
  'megadiversa-juego': MegadiversaJuego,
  'amenazas-juego': AmenazasJuego,
  'conservar-juego': ConservarJuego,
  'territorio-juego': TerritorioJuego,
  'calendario-juego': CalendarioJuego,
  'policultivo-juego': PolicultivoJuego,
  'dialogo-juego': DialogoJuego,
  'meiosis-i-ii-juego': MeiosisIoIIJuego,
  'oficio-juego': OficioJuego,
  'origen-celulas-juego': OrigenCelulasJuego,
  'origen-pluri-juego': OrigenPluriJuego,
  'pasteur-juego': PasteurJuego,
  'schleiden-schwann-juego': SchleidenSchwannJuego,
  'senal-juego': SenalJuego,
  'teoria-moderna-juego': TeoriaModernaJuego,
  'unicelulares-juego': UnicelularesJuego,
  'uniones-juego': UnionesJuego,
  'variedad-juego': VariedadJuego,
  'ventajas-juego': VentajasJuego,
  'virus-juego': VirusJuego,
  'ciclo-reloj': CicloReloj,
  'fases-mitosis': FasesMitosis,
  'cromosoma-compacta': CromosomaCompacta,
  'citocinesis': CitocinesisDiagrama,
  'semaforos-ciclo': SemaforosCiclo,
  // subtema 4.2: meiosis
  'pares-homologos': ParesHomologos,
  'cuenta-cromosomas': CuentaCromosomas,
  'meiosis-pasos': () => <MeiosisPasos />,
  'meiosis-ii': () => <MeiosisPasos inicial={4} />,
  'variedad-gametos': VariedadGametos,
  'mitosis-meiosis': ComparaMitosisMeiosis,
  'meiosis-juego': () => <MeiosisJuego />,
  'meiosis-ordena': () => <MeiosisJuego inicial="ordena" />,
  // subtema 4.3: metabolismo, comunicación y muerte celular
  'enzima-llave': EnzimaLlave,
  'atp-pila': AtpPila,
  'respiracion-fermentacion': RespiracionFermentacion,
  'senales-celulares': SenalesCelulares,
  'uniones-celulares': UnionesCelulares,
  'muerte-celular': MuerteCelular,
  // tema 5: de la célula al organismo
  'diferenciacion': Diferenciacion,
  'celulas-madre': CelulasMadre,
  'tejidos-animales': TejidosAnimales,
  'tejidos-vegetales': TejidosVegetales,
  'organo-tejidos': OrganoTejidos,
  'reproduccion-tipos': ReproduccionTipos,
  'tejidos-juego': () => <ClasificaCasos titulo="¿Qué tejido es?" opciones={['Epitelial', 'Conectivo', 'Muscular', 'Nervioso']} casos={CASOS_TEJIDOS} clave="cien:tejidos-mejor" pista="Pista: cubrir = epitelial; unir o sostener = conectivo; mover = muscular; informar = nervioso." />,
  'reproduccion-juego': () => <ClasificaCasos titulo="¿Asexual o sexual?" opciones={['Asexual', 'Sexual']} casos={CASOS_REPRODUCCION} clave="cien:reproduccion-mejor" pista="Pista: si hay un solo progenitor y los hijos son copias, es asexual; si se unen gametos de dos progenitores, es sexual." />,
  'oxigeno-juego': () => <ClasificaCasos titulo="¿Respiración o fermentación?" opciones={['Respiración (con O₂)', 'Fermentación (sin O₂)']} casos={CASOS_OXIGENO} clave="cien:oxigeno-mejor" pista="Pista: si trabaja la mitocondria y sale mucha energía, es respiración; si no hay oxígeno y salen ácido láctico o alcohol, es fermentación." />,
  'muerte-juego': () => <ClasificaCasos titulo="¿Apoptosis o necrosis?" opciones={['Apoptosis', 'Necrosis']} casos={CASOS_MUERTE} clave="cien:muerte-mejor" pista="Pista: si es una orden ordenada (desarrollo, defensa), es apoptosis; si es por un daño (golpe, quemadura, falta de sangre), es necrosis." />,
  'citoesqueleto': CitoesqueletoDiagrama,
  'ribosomas': RibosomasDiagrama,
  'peroxisomas': PeroxisomaDiagrama,
  'pared-matriz': MatrizParedDiagrama,
  'nucleo-receta': NucleoDiagrama,
  'cloroplasto-fotosintesis': CloroplastoDiagrama,
  'lisosoma-digiere': LisosomaDiagrama,
  'membrana-portero': () => <MembranaActividades inicial="portero" />,
  'membrana-osmosis': () => <MembranaActividades inicial="osmosis" />,
  'cuenta-celula': CuentaComoCelula,
  'endosimbiosis': Endosimbiosis,
  'experimento-pasteur': ExperimentoPasteur,
  'division-celular': DivisionCelular,
  'tejido-planta': () => <TejidosCelulas inicial="planta" />,
  'tejido-animal': () => <TejidosCelulas inicial="animal" />,
  'linneo-juego': LinneoJuego,
  'lamarck-juego': LamarckJuego,
  'cuvier-juego': CuvierJuego,
  'lyell-juego': LyellJuego,
  'beagle-juego': BeagleJuego,
  'darwin-wallace-juego': DarwinWallaceJuego,
  'sintesis-juego': SintesisJuego,
  'ritmos-juego': RitmosJuego,
  'fosil-juego': FosilJuego,
  'anatomia-juego': AnatomiaJuego,
  'embriones-juego': EmbrionesJuego,
  'biogeografia-juego': BiogeografiaJuego,
  'molecular-juego': MolecularJuego,
  'extremidades-homologas': ExtremidadesHomologas,
  'ingredientes-juego': IngredientesJuego,
  'polillas-juego': PolillasJuego,
  'artificial-juego': ArtificialJuego,
  'resistencia-juego': ResistenciaJuego,
  'tipos-seleccion-juego': TiposSeleccionJuego,
  'simulador-polillas': SimuladorPolillas,
  'adaptacion-juego': AdaptacionJuego,
  'morfologica-juego': MorfologicaJuego,
  'fisiologica-juego': FisiologicaJuego,
  'conducta-juego': ConductaJuego,
  'mimetismo-juego': MimetismoJuego,
  'colibri-flores': ColibriFlores,
  'mecanismos-juego': MecanismosJuego,
  'deriva-juego': DerivaJuego,
  'flujo-juego': FlujoJuego,
  'sexual-juego': SexualJuego,
  'hardy-juego': HardyJuego,
  'simulador-deriva': SimuladorDeriva,
  'especie-juego': EspecieJuego,
  'aislamiento-juego': AislamientoJuego,
  'alopatrica-juego': AlopatricaJuego,
  'radiacion-juego': RadiacionJuego,
  'istmo-panama': IstmoPanama,
  'categorias-juego': CategoriasJuego,
  'dominios-juego': DominiosJuego,
  'cladograma-juego': CladogramaJuego,
  'arbol-vida-juego': ArbolVidaJuego,
  clasificador: Clasificador,
  'orden-historia-juego': OrdenHistoriaJuego,
  'extinciones-juego': ExtincionesJuego,
  'fosiles-colombia-juego': FosilesColombiaJuego,
  'humanos-juego': HumanosJuego,
  'calendario-tierra': CalendarioTierra,
  'materia-recicla-juego': MateriaReciclaJuego,
  'ciclo-agua-juego': CicloAguaJuego,
  'ciclo-carbono-juego': CicloCarbonoJuego,
  'ciclo-nitrogeno-juego': CicloNitrogenoJuego,
  'ciclos-repaso-juego': CiclosRepasoJuego,
  'viaje-carbono': ViajeCarbono,
  'agua-planeta-juego': AguaPlanetaJuego,
  'cuenca-juego': CuencaJuego,
  'fabricas-agua-juego': FabricasAguaJuego,
  'huella-hidrica-juego': HuellaHidricaJuego,
  'maqueta-cuenca': MaquetaCuenca,
  'que-es-suelo-juego': QueEsSueloJuego,
  'horizontes-juego': HorizontesJuego,
  'erosion-juego': ErosionJuego,
  'deforestacion-juego': DeforestacionJuego,
  'conservar-suelo-juego': ConservarSueloJuego,
  'perfil-suelo': PerfilSuelo,
  'tiempo-clima-juego': TiempoClimaJuego,
  'invernadero-juego': InvernaderoJuego,
  'cambio-climatico-juego': CambioClimaticoJuego,
  'nino-nina-juego': NinoNinaJuego,
  'mitigar-adaptar-juego': MitigarAdaptarJuego,
  'simulador-co2': SimuladorCo2,
  'que-es-contaminacion-juego': QueEsContaminacionJuego,
  'agua-contaminada-juego': AguaContaminadaJuego,
  'aire-contaminado-juego': AireContaminadoJuego,
  'mercurio-juego': MercurioJuego,
  'eutrofizacion-juego': EutrofizacionJuego,
  'plasticos-juego': PlasticosJuego,
  'rio-contaminado': RioContaminado,
  'recursos-juego': RecursosJuego,
  'hidroelectrica-juego': HidroelectricaJuego,
  'represas-juego': RepresasJuego,
  'fuentes-energia-juego': FuentesEnergiaJuego,
  'huella-ecologica-juego': HuellaEcologicaJuego,
  'mezcla-electrica': MezclaElectrica,
  'residuos-juego': ResiduosJuego,
  'las-r-juego': LasRJuego,
  'separar-juego': SepararJuego,
  'compostaje-juego': CompostajeJuego,
  'economia-circular-juego': EconomiaCircularJuego,
  canecas: Canecas,
  'es-materia-juego': EsMateriaJuego,
  'que-ciencia-juego': QueCienciaJuego,
  'quimica-campo-juego': QuimicaCampoJuego,
  'lab-seguro-juego': LabSeguroJuego,
  'masa-volumen-juego': MasaVolumenJuego,
  'flota-hunde-juego': FlotaHundeJuego,
  'que-propiedad-juego': QuePropiedadJuego,
  'hierve-juego': HierveJuego,
  'estado-juego': EstadoJuego,
  'cambio-estado-juego': CambioEstadoJuego,
  'meseta-juego': MesetaJuego,
  'particulas-temperatura': ParticulasTemperatura,
  'fisico-quimico-juego': FisicoQuimicoJuego,
  'senal-quimica-juego': SenalQuimicaJuego,
  'propiedad-fq-juego': PropiedadFQJuego,
  'elemento-compuesto-juego': ElementoCompuestoJuego,
  'homo-hetero-juego': HomoHeteroJuego,
  'donde-va-juego': DondeVaJuego,
  'arbol-materia': ArbolMateria,
  'separar-hetero-juego': SepararHeteroJuego,
  'separar-homo-juego': SepararHomoJuego,
  'cafe-separa-juego': CafeSeparaJuego,
  'democrito-juego': DemocritoJuego,
  'dalton-juego': DaltonJuego,
  'thomson-juego': ThomsonJuego,
  'rutherford-juego': RutherfordJuego,
  'bohr-juego': BohrJuego,
  'nube-juego': NubeJuego,
  'chadwick-juego': ChadwickJuego,
  'lamina-oro': LaminaOro,
  'arma-atomo': ArmaAtomo,
  'particulas-juego': ParticulasJuego,
  'numero-atomico-juego': NumeroAtomicoJuego,
  'ion-juego': IonJuego,
  'isotopo-juego': IsotopoJuego,
  'llena-orbitales': LlenaOrbitales,
  'capas-e-juego': CapasElectronesJuego,
  'moeller-juego': MoellerJuego,
  'hund-juego': HundJuego,
  'cuanticos-juego': CuanticosJuego,
  'tabla-periodica': TablaPeriodica,
  'historia-tabla-juego': HistoriaTablaJuego,
  'grupo-periodo-juego': GrupoPeriodoJuego,
  'metal-juego': MetalJuego,
  'familia-juego': FamiliaJuego,
  'colombia-elementos-juego': ColombiaElementosJuego,
  'mapa-calor': MapaCalor,
  'radio-juego': RadioJuego,
  'ionizacion-juego': IonizacionJuego,
  'electroneg-juego': ElectronegatividadJuego,
  'metalico-juego': MetalicoJuego,
  'arma-lewis': ArmaLewis,
  'octeto-juego': OctetoJuego,
  'tipo-enlace-juego': TipoEnlaceJuego,
  'polar-juego': PolarJuego,
  'lewis-juego': LewisJuego,
  'geometria-vsepr': GeometriaVsepr,
  'intra-inter-juego': IntraInterJuego,
  'geometria-juego': GeometriaJuego,
  'molecula-polar-juego': MoleculaPolarJuego,
  'fuerza-juego': FuerzaJuego,
  'disuelve-juego': DisuelveJuego,
  'vida-media': VidaMedia,
  'calculadora-oxidacion': CalculadoraOxidacion,
  'oxidacion-signo-juego': OxidacionSignoJuego,
  'reglas-oxidacion-juego': ReglasOxidacionJuego,
  'calcula-oxidacion-juego': CalculaOxidacionJuego,
  'ion-oxidacion-juego': IonOxidacionJuego,
  'formador-oxidos': FormadorOxidos,
  'funciones-juego': FuncionesJuego,
  'formula-oxidos-juego': FormulaOxidosJuego,
  'sistema-nombre-juego': SistemaNombreJuego,
  'hidroxidos-juego': HidroxidosJuego,
  'fabrica-compuestos': FabricaCompuestos,
  'hidracidos-juego': HidracidosJuego,
  'oso-ico-juego': OsoIcoJuego,
  'aniones-juego': AnionesJuego,
  'sales-juego': SalesJuego,
  'partes-ecuacion-juego': PartesEcuacionJuego,
  'sintesis-descomposicion-juego': SintesisDescomposicionJuego,
  'desplazamiento-juego': DesplazamientoJuego,
  'tipos-reaccion-juego': TiposReaccionJuego,
  'exo-endo-juego': ExoEndoJuego,
  'balanza-ecuaciones': BalanzaEcuaciones,
  'balanceada-juego': BalanceadaJuego,
  'coeficiente-juego': CoeficienteJuego,
  'oxida-reduce-juego': OxidaReduceJuego,
  'fabrica-fes': FabricaFeS,
  'masa-cambia-juego': MasaCambiaJuego,
  'proporcion-agua-juego': ProporcionAguaJuego,
  'cual-ley-juego': CualLeyJuego,
  'convertidor-mol': ConvertidorMol,
  'unidad-contar-juego': UnidadContarJuego,
  'masa-molar-juego': MasaMolarJuego,
  'conversion-juego': ConversionJuego,
  'empirica-juego': EmpiricaJuego,
  'reactivo-limite': ReactivoLimite,
  'mol-mol-juego': MolMolJuego,
  'masa-masa-juego': MasaMasaJuego,
  'limite-juego': LimiteJuego,
  'caja-gas': CajaGas,
  'propiedad-gas-juego': PropiedadGasJuego,
  'variable-gas-juego': VariableGasJuego,
  'kelvin-juego': KelvinJuego,
  'unidades-presion-juego': UnidadesPresionJuego,
  'altura-presion-juego': AlturaPresionJuego,
  'piston-gas': PistonGas,
  'boyle-juego': BoyleJuego,
  'charles-juego': CharlesJuego,
  'gay-lussac-juego': GayLussacJuego,
  'cual-ley-gas-juego': CualLeyGasJuego,
  'avogadro-juego': AvogadroJuego,
  'gas-ideal-juego': GasIdealJuego,
  'olla-ebullicion': OllaEbullicion,
  'enlace-puente-juego': EnlacePuenteJuego,
  'tension-juego': TensionJuego,
  'calor-agua-juego': CalorAguaJuego,
  'hielo-juego': HieloJuego,
  'ebullicion-juego': EbullicionJuego,
  'solido-juego': SolidoJuego,
  'lab-soluciones': LabSoluciones,
  'se-disuelve-juego': SeDisuelveJuego,
  'saturacion-juego': SaturacionJuego,
  'factores-solubilidad-juego': FactoresSolubilidadJuego,
  'curva-juego': CurvaJuego,
  'coloide-juego': ColoideJuego,
  'preparador-soluciones': PreparadorSoluciones,
  'concentrada-juego': ConcentradaJuego,
  'porcentaje-juego': PorcentajeJuego,
  'ppm-juego': PpmJuego,
  'molaridad-juego': MolaridadJuego,
  'dilucion-juego': DilucionJuego,
  'normalidad-juego': NormalidadJuego,
  'etiqueta-juego': EtiquetaJuego,
  'reactor-colisiones': ReactorColisiones,
  'rapida-lenta-juego': RapidaLentaJuego,
  'mas-rapido-juego': MasRapidoJuego,
  'colision-juego': ColisionJuego,
  'activacion-juego': ActivacionJuego,
  'conservar-alimentos-juego': ConservarAlimentosJuego,
  'balancin-chatelier': BalancinChatelier,
  'reversible-juego': ReversibleJuego,
  'equilibrio-quimico-juego': EquilibrioJuego,
  'chatelier-juego': ChatelierJuego,
  'kc-juego': KcJuego,
  'equilibrio-vida-juego': EquilibrioVidaJuego,
  'escala-ph': EscalaPh,
  'acido-o-base-juego': AcidoOBaseJuego,
  'ph-escala-juego': PhJuego,
  'indicador-juego': IndicadorJuego,
  'suelo-ph-juego': SueloPhJuego,
  'fuerte-debil-juego': FuerteDebilJuego,
  'bronsted-juego': BronstedJuego,
  'calculadora-coligativa': CalculadoraColigativa,
  'coligativa-juego': ColigativaJuego,
  'crioscopia-juego': CrioscopiaJuego,
  'osmosis-quimica-juego': OsmosisJuego,
  'tipos-radiacion-juego': TiposRadiacionJuego,
  'vida-media-juego': VidaMediaJuego,
  'usos-nucleares-juego': UsosNuclearesJuego,
  'proteccion-juego': ProteccionJuego,
  'amenaza-vulnerabilidad-juego': AmenazaVulnerabilidadJuego,
  'amenazas-colombia-juego': AmenazasColombiaJuego,
  'armero-juego': ArmeroJuego,
  'antes-durante-despues-juego': AntesDuranteDespuesJuego,
  'plan-escolar-juego': PlanEscolarJuego,
  'riesgo-vereda': RiesgoVereda,
  'desarrollo-sostenible-juego': DesarrolloSostenibleJuego,
  'ods-juego': OdsJuego,
  'prae-juego': PraeJuego,
  'proyecto-aula-juego': ProyectoAulaJuego,
  'participacion-juego': ParticipacionJuego,
  'arbol-problemas': ArbolProblemas,
  'termostato-cuerpo': TermostatoCuerpo,
  'homeo-equilibrio-juego': HomeoEquilibrioJuego,
  'homeo-asa-juego': HomeoAsaJuego,
  'homeo-temperatura-juego': HomeoTemperaturaJuego,
  'homeo-agua-juego': HomeoAguaJuego,
  'homeo-glucosa-juego': HomeoGlucosaJuego,
  'homeo-sistemas-juego': HomeoSistemasJuego,
  'nutrientes-juego': NutrientesJuego,
  'dig-recorrido-juego': DigRecorridoJuego,
  'dig-mecanica-juego': DigMecanicaJuego,
  'dig-absorcion-juego': DigAbsorcionJuego,
  'dig-animales-juego': DigAnimalesJuego,
  'pulso-ejercicio': PulsoEjercicio,
  'ventilacion-juego': VentilacionJuego,
  'alveolo-juego': AlveoloJuego,
  'corazon-juego': CorazonJuego,
  'vasos-juego': VasosJuego,
  'sangre-comp-juego': SangreCompJuego,
  'resp-animales-juego': RespAnimalesJuego,
  'rinon-agua': RinonAgua,
  'exc-organos-juego': ExcOrganosJuego,
  'urinario-juego': UrinarioJuego,
  'nefrona-juego': NefronaJuego,
  'orina-juego': OrinaJuego,
  'peces-agua-juego': PecesAguaJuego,
  'inmunidad-rebano': InmunidadRebano,
  'lineas-juego': LineasJuego,
  'barreras-juego': BarrerasJuego,
  'innata-juego': InnataJuego,
  'anticuerpos-juego': AnticuerposJuego,
  'vacunas-juego': VacunasJuego,
  'fallas-inmune-juego': FallasInmuneJuego,
  'tiempo-reaccion': TiempoReaccion,
  'ner-mapa-juego': NerMapaJuego,
  'neurona-juego': NeuronaJuego,
  'sinapsis-juego': SinapsisJuego,
  'reflejo-juego': ReflejoJuego,
  'encefalo-juego': EncefaloJuego,
  'psicoactivas-juego': PsicoactivasJuego,
  'glucosa-dia': GlucosaDia,
  'hormona-que-juego': HormonaQueJuego,
  'glandulas-juego': GlandulasJuego,
  'diabetes-juego': DiabetesJuego,
  'estres-juego': EstresJuego,
  'hormonas-crecimiento-juego': HormonasCrecimientoJuego,
  'nerv-endo-juego': NervEndoJuego,
  'brazo-palanca': BrazoPalanca,
  'esqueleto-funcion-juego': EsqueletoFuncionJuego,
  'hueso-vivo-juego': HuesoVivoJuego,
  'articulaciones-juego': ArticulacionesJuego,
  'musculos-tipos-juego': MusculosTiposJuego,
  'palanca-juego': PalancaJuego,
  'sarcomero-juego': SarcomeroJuego,
  'mi-semana': MiSemana,
  'salud-dimensiones-juego': SaludDimensionesJuego,
  'sueno-juego': SuenoJuego,
  'plato-juego': PlatoJuego,
  'prevencion-juego': PrevencionJuego,
  'sellos-juego': SellosJuego,
  'reproductor-juego': ReproductorJuego,
  'fecundacion-juego': FecundacionJuego,
  'ciclo-menstrual-juego': CicloMenstrualJuego,
  'embarazo-juego': EmbarazoJuego,
  'sexualidad-juego': SexualidadJuego,
  'prevencion-rep-juego': PrevencionRepJuego,
}
