import { describe, expect, it } from 'vitest'
import { estadoEjercicio, formatearUltimaVez, indiceEjercicioActual, seriesHechas, textoSugerencia } from './sesion-activa'

const ej = (...completadas: boolean[]) => ({ series: completadas.map((completada) => ({ completada })) })

describe('estadoEjercicio', () => {
  it('completo, empezado y pendiente', () => {
    expect(estadoEjercicio(ej(true, true))).toBe('completo')
    expect(estadoEjercicio(ej(true, false))).toBe('empezado')
    expect(estadoEjercicio(ej(false, false))).toBe('pendiente')
  })
  it('sin series no cuenta como completo', () => {
    expect(estadoEjercicio(ej())).toBe('pendiente')
  })
})

describe('indiceEjercicioActual', () => {
  it('el primero sin completar', () => {
    expect(indiceEjercicioActual([ej(true, true), ej(true, false), ej(false)])).toBe(1)
  })
  it('si saltaste uno, vuelve al que quedó atrás', () => {
    expect(indiceEjercicioActual([ej(false, false), ej(true, true)])).toBe(0)
  })
  it('todo hecho: -1', () => {
    expect(indiceEjercicioActual([ej(true), ej(true, true)])).toBe(-1)
  })
})

describe('seriesHechas', () => {
  it('cuenta las completadas', () => {
    expect(seriesHechas(ej(true, false, true))).toBe('2 de 3')
  })
})

describe('formatearUltimaVez', () => {
  it('mismo peso: el peso una vez y las reps de cada serie', () => {
    expect(formatearUltimaVez([
      { peso_kg: 60, repeticiones: 11 },
      { peso_kg: 60, repeticiones: 11 },
      { peso_kg: 60, repeticiones: 10 },
    ])).toBe('60 kg × 11 · 11 · 10')
  })
  it('pesos distintos, con coma decimal', () => {
    expect(formatearUltimaVez([
      { peso_kg: 60, repeticiones: 11 },
      { peso_kg: 62.5, repeticiones: 9 },
    ])).toBe('60 kg × 11 · 62,5 kg × 9')
  })
  it('datos a medias', () => {
    expect(formatearUltimaVez([{ peso_kg: 70, repeticiones: null }])).toBe('70 kg')
    expect(formatearUltimaVez([{ peso_kg: null, repeticiones: 12 }])).toBe('12 reps')
  })
  it('sin dato', () => {
    expect(formatearUltimaVez([])).toBeNull()
    expect(formatearUltimaVez([{ peso_kg: null, repeticiones: null }])).toBeNull()
  })
})

describe('textoSugerencia', () => {
  it('subir y mantener', () => {
    expect(textoSugerencia({ accion: 'subir', pesoSugerido: 62.5 })).toBe('Subí a 62,5 kg: llegaste al tope en todas')
    expect(textoSugerencia({ accion: 'mantener', pesoSugerido: 70 })).toBe('Mantené 70 kg y buscá más reps')
  })
  it('sin datos', () => {
    expect(textoSugerencia({ accion: 'sin_datos', pesoSugerido: null })).toBeNull()
  })
})
