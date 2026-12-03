import { describe, expect, it } from 'vitest'
import { compararSerie, progresoDeSesion } from './progreso'

const hoy = (peso: string, reps: string, completada = true) => ({ peso_kg: peso, repeticiones: reps, completada })

describe('compararSerie', () => {
  const antes = { peso_kg: 100, repeticiones: 8 }
  it('más peso es mejora aunque salgan menos reps', () => {
    expect(compararSerie(hoy('102.5', '6'), antes)).toEqual({ tipo: 'mejor', texto: '+2,5 kg' })
  })
  it('mismo peso, más reps', () => {
    expect(compararSerie(hoy('100', '9'), antes)).toEqual({ tipo: 'mejor', texto: '+1 rep' })
    expect(compararSerie(hoy('100', '10'), antes)).toEqual({ tipo: 'mejor', texto: '+2 reps' })
  })
  it('igual', () => {
    expect(compararSerie(hoy('100', '8'), antes)).toEqual({ tipo: 'igual', texto: '=' })
  })
  it('menos peso o menos reps', () => {
    expect(compararSerie(hoy('95', '12'), antes)).toEqual({ tipo: 'peor' })
    expect(compararSerie(hoy('100', '7'), antes)).toEqual({ tipo: 'peor' })
  })
  it('sin datos para comparar', () => {
    expect(compararSerie(hoy('', '8'), antes)).toBeNull()
    expect(compararSerie(hoy('100', '8'), null)).toBeNull()
    expect(compararSerie(hoy('100', '8'), { peso_kg: null, repeticiones: 8 })).toBeNull()
  })
})

describe('progresoDeSesion', () => {
  it('cuenta los que superaron la vez anterior', () => {
    const r = progresoDeSesion([
      { nombre: 'pecho', series: [hoy('100', '9'), hoy('100', '7')], ultimas_series: [{ peso_kg: 100, repeticiones: 8 }, { peso_kg: 100, repeticiones: 7 }] },
      { nombre: 'jalón', series: [hoy('60', '10')], ultimas_series: [{ peso_kg: 60, repeticiones: 11 }] },
      { nombre: 'nuevo', series: [hoy('20', '10')], ultimas_series: [] },
      { nombre: 'sin hacer', series: [hoy('50', '10', false)], ultimas_series: [{ peso_kg: 40, repeticiones: 10 }] },
    ])
    expect(r).toEqual({ comparables: 2, mejoraron: ['pecho'] })
  })
})
