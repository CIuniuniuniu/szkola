import { calcAverage, validateGrade } from './grades'

describe('calcAverage', () => {
  it('liczy średnią', () => expect(calcAverage([5, 4, 3])).toBe(4))
  it('zaokrągla wynik', () => expect(calcAverage([5, 4, 4])).toBeCloseTo(4.33, 3))
  it('zwraca null', () => expect(calcAverage([])).toBeNull())
})

describe('validateGrade', () => {
  it.each([[1,true],[3,true],[6,true],[0,false],[7,false],[3.5,false],[-2,false],[NaN,false],[Number(''),false]])('validateGrade(%s) -> %s', (n, wynik) => {
    expect(validateGrade(n)).toBe(wynik)
  })
})
