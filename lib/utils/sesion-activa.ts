// Estado de la sesión activa para la pantalla: qué ejercicio es "el de ahora"
// y cómo se resume cada uno cuando está plegado. Lógica pura.

export interface SerieEstado {
  completada: boolean
}

export interface EjercicioEstado {
  series: SerieEstado[]
}

export type EstadoEjercicio = 'completo' | 'empezado' | 'pendiente'

export function estadoEjercicio(ej: EjercicioEstado): EstadoEjercicio {
  const hechas = ej.series.filter((s) => s.completada).length
  if (ej.series.length > 0 && hechas === ej.series.length) return 'completo'
  return hechas > 0 ? 'empezado' : 'pendiente'
}

/**
 * El ejercicio "de ahora": el primero, en orden, que no está completo.
 * Así, al completar la última serie de uno, el siguiente pasa a ser el actual
 * sin tocar nada. -1 si ya está todo hecho.
 */
export function indiceEjercicioActual(ejercicios: EjercicioEstado[]): number {
  return ejercicios.findIndex((ej) => estadoEjercicio(ej) !== 'completo')
}

/** "3 de 3" */
export function seriesHechas(ej: EjercicioEstado): string {
  return `${ej.series.filter((s) => s.completada).length} de ${ej.series.length}`
}

type SerieAnterior = { peso_kg: number | null; repeticiones: number | null }

const kg = (n: number) => `${String(n).replace('.', ',')} kg`

function una(s: SerieAnterior): string | null {
  const peso = s.peso_kg !== null ? kg(s.peso_kg) : null
  if (peso && s.repeticiones !== null) return `${peso} × ${s.repeticiones}`
  if (peso) return peso
  if (s.repeticiones !== null) return `${s.repeticiones} reps`
  return null
}

/**
 * Las series de la vez anterior en una línea corta.
 * Mismo peso en todas: "60 kg × 11 · 11 · 10". Pesos distintos: "60 kg × 11 · 62,5 kg × 9".
 * null si no hay dato.
 */
export function formatearUltimaVez(series: SerieAnterior[]): string | null {
  const conDato = series.filter((s) => s.peso_kg !== null || s.repeticiones !== null)
  if (conDato.length === 0) return null
  const peso = conDato[0].peso_kg
  const mismoPeso = peso !== null && conDato.every((s) => s.peso_kg === peso && s.repeticiones !== null)
  if (mismoPeso) return `${kg(peso)} × ${conDato.map((s) => s.repeticiones).join(' · ')}`
  return conDato.map(una).filter(Boolean).join(' · ')
}

/** La sugerencia de progresión en una frase para la pantalla, o null si no hay base */
export function textoSugerencia(s: { accion: 'subir' | 'mantener' | 'sin_datos'; pesoSugerido: number | null }): string | null {
  if (s.pesoSugerido === null || s.accion === 'sin_datos') return null
  if (s.accion === 'subir') return `Subí a ${kg(s.pesoSugerido)}: llegaste al tope en todas`
  return `Mantené ${kg(s.pesoSugerido)} y buscá más reps`
}
