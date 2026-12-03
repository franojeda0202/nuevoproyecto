import { describe, expect, it } from 'vitest'
import { capitalizar } from './texto'

describe('capitalizar', () => {
  it('solo la primera letra', () => {
    expect(capitalizar('pecho plano en máquina')).toBe('Pecho plano en máquina')
    expect(capitalizar('élite')).toBe('Élite')
    expect(capitalizar('')).toBe('')
  })
})
