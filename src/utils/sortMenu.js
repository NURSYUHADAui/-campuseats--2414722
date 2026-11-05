// Personal feature (matric digit 2): sort by price or popularity.
// Returns a sorted COPY; the fetched menu array is never changed.
export function sortMenu(menu, sortBy) {
  return [...menu].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price
    if (sortBy === 'price-desc') return b.price - a.price
    if (sortBy === 'popular') return Number(b.popular) - Number(a.popular)
    return 0 // default: menu order (sort is stable)
  })
}
