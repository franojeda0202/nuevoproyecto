import { describe, expect, it } from 'vitest'
import { incremento, sugerirProgresion, topeDelRango } from './progresion'

describe('topeDelRango', () => {
  it('rango, número fijo y texto', () => {
    expect(topeDelRango('8-11')).toBe(11)
    expect(topeDelRango('10')).toBe(10)
    expect(topeDelRango('Al fallo')).toBeNull()
  })
})

describe('incremento', () => {
  it('1 kg en pesos livianos, 2,5 en el resto', () => {
    expect(incremento(12)).toBe(1)
    expect(incremento(60)).toBe(2.5)
  })
})

describe('sugerirProgresion', () => {
  it('todas las series en el tope: subir', () => {
    const s = sugerirProgresion([{ peso_kg: 60, repeticiones: 11 }, { peso_kg: 60, repeticiones: 11 }], '8-11')
    expect(s.accion).toBe('subir')
    expect(s.pesoSugerido).toBe(62.5)
  })
  it('alguna serie por debajo del tope: mantener', () => {
    const s = sugerirProgresion([{ peso_kg: 60, repeticiones: 11 }, { peso_kg: 60, repeticiones: 9 }], '8-11')
    expect(s.accion).toBe('mantener')
    expect(s.pesoSugerido).toBe(60)
  })
  it('respeta el rango de cada serie', () => {
    // 6-8 / 8-10: la primera llega a 8 y la segunda a 10
    const s = sugerirProgresion([{ peso_kg: 70, repeticiones: 8 }, { peso_kg: 70, repeticiones: 10 }], '6-8 / 8-10')
    expect(s.accion).toBe('subir')
    expect(s.pesoSugerido).toBe(72.5)
  })
  it('pesos distintos entre series: mantener el más alto', () => {
    const s = sugerirProgresion([{ peso_kg: 70, repeticiones: 11 }, { peso_kg: 65, repeticiones: 11 }], '8-11')
    expect(s.accion).toBe('mantener')
    expect(s.pesoSugerido).toBe(70)
  })
  it('sin datos', () => {
    expect(sugerirProgresion([], '8-11').accion).toBe('sin_datos')
    expect(sugerirProgresion([{ peso_kg: null, repeticiones: 10 }], '8-11').accion).toBe('sin_datos')
  })
  it('con menos series que las programadas: mantener aunque estén en el tope', () => {
    const s = sugerirProgresion([{ peso_kg: 60, repeticiones: 11 }, { peso_kg: 60, repeticiones: 11 }], '8-11', 3)
    expect(s.accion).toBe('mantener')
    expect(s.pesoSugerido).toBe(60)
  })
  it('con todas las series programadas en el tope: subir', () => {
    const tres = [11, 11, 11].map((r) => ({ peso_kg: 60, repeticiones: r }))
    expect(sugerirProgresion(tres, '8-11', 3).accion).toBe('subir')
  })
})
