import { describe, it, expect } from 'vitest'
import { sortMenu } from '../features.js'

// Personal feature (matric digit 2): sort by price or popularity.
const menu = [
  { id: 'a', name: 'Beef Burger', price: 9.0, popularity: 31 },
  { id: 'b', name: 'Iced Lemon Tea', price: 2.5, popularity: 22 },
  { id: 'c', name: 'Chicken Sandwich', price: 7.5, popularity: 90 },
]
const ids = (list) => list.map((i) => i.id)

describe('sortMenu', () => {
  it('sorts by price, low to high', () => {
    expect(ids(sortMenu(menu, 'price-asc'))).toEqual(['b', 'c', 'a'])
  })

  it('sorts by popularity, most popular first', () => {
    expect(ids(sortMenu(menu, 'popular'))).toEqual(['c', 'a', 'b'])
  })

  it('does not change the input array (edge case)', () => {
    const before = ids(menu)
    sortMenu(menu, 'price-desc')
    expect(ids(menu)).toEqual(before)
  })

  it('treats an item with no popularity as 0 (edge case)', () => {
    const withMissing = [...menu, { id: 'd', name: 'New item', price: 5 }]
    expect(ids(sortMenu(withMissing, 'popular')).at(-1)).toBe('d')
  })
})