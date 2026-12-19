// Personal feature (matric digit 2): sort by price or popularity.
// A pure function: no React, no Firebase. Returns a sorted COPY; the input is never changed.
export function sortMenu(menu, sortBy) {
  return [...menu].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price
    if (sortBy === 'price-desc') return b.price - a.price
    if (sortBy === 'popular') return (b.popularity ?? 0) - (a.popularity ?? 0)
    return 0 // default: menu order (sort is stable)
  })
}