// Sugerencia de progresión por ejercicio, calculada con reglas y no por el
// modelo: el número lo decide el código (testeable) y el coach solo lo explica.
// Misma idea que ByeByeScammer: reglas primero, el modelo como segunda capa.
//
// Imports relativos (no '@/'): este módulo también lo usa el script de
// evaluación, que corre fuera de Next.

import { rangoDeSerie } from '../utils/rangos-series'

export interface SerieHecha {
  peso_kg: number | null
  repeticiones: number | null
}

export type AccionProgresion = 'subir' | 'mantener' | 'sin_datos'

export interface Sugerencia {
  accion: AccionProgresion
  pesoSugerido: number | null
  motivo: string
}

/** "8-11" → 11, "10" → 10, "Al fallo" → null */
export function topeDelRango(rango: string): number | null {
  const numeros = rango.match(/\d+/g)
  if (!numeros) return null
  return Number(numeros[numeros.length - 1])
}

/** Salto chico en pesos livianos, 2,5 kg en el resto */
export function incremento(peso: number): number {
  return peso < 20 ? 1 : 2.5
}

function kg(n: number): string {
  return `${String(Math.round(n * 10) / 10).replace('.', ',')} kg`
}

/**
 * Doble progresión: si en la última sesión todas las series llegaron al tope
 * de su rango con el mismo peso, se sube el peso. Si no, se mantiene el peso
 * y se buscan más repeticiones.
 */
export function sugerirProgresion(
  ultimas: SerieHecha[],
  repeticionesRutina: string,
  seriesProgramadas?: number
): Sugerencia {
  const validas = ultimas.filter((s) => s.peso_kg !== null && s.repeticiones !== null) as Array<{
    peso_kg: number
    repeticiones: number
  }>
  if (validas.length === 0) {
    return { accion: 'sin_datos', pesoSugerido: null, motivo: 'No hay registros con peso y repeticiones de este ejercicio.' }
  }

  const pesoBase = Math.max(...validas.map((s) => s.peso_kg))

  // Si la última vez quedaron series sin hacer, no hay base para subir
  if (seriesProgramadas !== undefined && validas.length < seriesProgramadas) {
    return {
      accion: 'mantener',
      pesoSugerido: pesoBase,
      motivo: `La última vez hiciste ${validas.length} de ${seriesProgramadas} series: mantener ${kg(pesoBase)} y completarlas.`,
    }
  }
  const enElTope = validas.every((s, i) => {
    const tope = topeDelRango(rangoDeSerie(repeticionesRutina, i + 1))
    return tope !== null && s.repeticiones >= tope && s.peso_kg === pesoBase
  })

  if (enElTope) {
    const nuevo = pesoBase + incremento(pesoBase)
    return {
      accion: 'subir',
      pesoSugerido: nuevo,
      motivo: `Todas las series llegaron al tope del rango con ${kg(pesoBase)}: subir a ${kg(nuevo)}.`,
    }
  }
  return {
    accion: 'mantener',
    pesoSugerido: pesoBase,
    motivo: `No todas las series llegaron al tope del rango: mantener ${kg(pesoBase)} y buscar más repeticiones.`,
  }
}
