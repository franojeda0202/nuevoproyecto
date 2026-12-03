// Comparación con la vez anterior, para mostrar el progreso durante la sesión.
// En kilos y repeticiones, no en porcentaje: así se piensa en el gimnasio, y
// un % de volumen baja justo el día que se sube el peso y salen menos reps.

export interface SerieAnterior {
  peso_kg: number | null
  repeticiones: number | null
}

export interface SerieDeHoy {
  peso_kg: string
  repeticiones: string
  completada: boolean
}

export type Comparacion =
  | { tipo: 'mejor'; texto: string }
  | { tipo: 'igual'; texto: string }
  | { tipo: 'peor' }

function numero(valor: string): number | null {
  if (!valor.trim()) return null
  const n = Number(valor.replace(',', '.'))
  return Number.isFinite(n) && n >= 0 ? n : null
}

const kg = (n: number) => `${String(Math.round(n * 10) / 10).replace('.', ',')} kg`

/**
 * Hoy contra la misma serie la vez anterior. Más peso cuenta como mejora
 * aunque salgan menos reps (es lo que pide la doble progresión).
 * null si falta algún dato para comparar.
 */
export function compararSerie(hoy: SerieDeHoy, antes: SerieAnterior | null | undefined): Comparacion | null {
  if (!antes || antes.peso_kg === null || antes.repeticiones === null) return null
  const peso = numero(hoy.peso_kg)
  const reps = numero(hoy.repeticiones)
  if (peso === null || reps === null) return null

  if (peso > antes.peso_kg) return { tipo: 'mejor', texto: `+${kg(peso - antes.peso_kg)}` }
  if (peso < antes.peso_kg) return { tipo: 'peor' }
  if (reps > antes.repeticiones) {
    const mas = reps - antes.repeticiones
    return { tipo: 'mejor', texto: `+${mas} ${mas === 1 ? 'rep' : 'reps'}` }
  }
  if (reps < antes.repeticiones) return { tipo: 'peor' }
  return { tipo: 'igual', texto: '=' }
}

export interface EjercicioParaProgreso {
  nombre: string
  series: SerieDeHoy[]
  ultimas_series: SerieAnterior[]
}

export interface ProgresoSesion {
  /** Ejercicios que se pueden comparar: tienen vez anterior y alguna serie hecha hoy */
  comparables: number
  /** De esos, los que superaron la vez anterior: alguna serie mejor y ninguna peor */
  mejoraron: string[]
}

export function progresoDeSesion(ejercicios: EjercicioParaProgreso[]): ProgresoSesion {
  let comparables = 0
  const mejoraron: string[] = []
  for (const ej of ejercicios) {
    const comparaciones = ej.series
      .map((s, i) => (s.completada ? compararSerie(s, ej.ultimas_series[i]) : null))
      .filter((c): c is Comparacion => c !== null)
    if (comparaciones.length === 0) continue
    comparables++
    const alguna = comparaciones.some((c) => c.tipo === 'mejor')
    const ninguna = comparaciones.every((c) => c.tipo !== 'peor')
    if (alguna && ninguna) mejoraron.push(ej.nombre)
  }
  return { comparables, mejoraron }
}
