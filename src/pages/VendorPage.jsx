import { Link, useParams } from 'react-router'
import { useVendors } from '../hooks/useVendors.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import MenuList from '../components/MenuList.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

// Personal feature (matric digit 2): sort by price or popularity.
function compareBy(sortBy) {
  return (a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price
    if (sortBy === 'price-desc') return b.price - a.price
    if (sortBy === 'popular') return Number(b.popular) - Number(a.popular)
    return 0 // default: menu order
  }
}

function VendorPage() {
  const { id } = useParams() // /vendor/2414722-kafe-asiah → { id: '2414722-kafe-asiah' }
  const { vendors, loading, error, reload } = useVendors()
  // Week 4 step: the sort choice survives page changes and refreshes.
  const [sortBy, setSortBy] = useLocalStorage('campuseats-sort', 'default')

  // All hooks are above this line: hooks must never come after an early return.
  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={reload} />

  const vendor = vendors.find((v) => v.id === id)

  if (!vendor) {
    return (
      <div className="card">
        <h2>Vendor not found</h2>
        <p className="muted">No vendor has the id "{id}".</p>
        <Link to="/">Back to vendors</Link>
      </div>
    )
  }

  const sortedMenu = [...vendor.menu].sort(compareBy(sortBy)) // sort a copy, never the original

  return (
    <section>
      <p><Link to="/">← All vendors</Link></p>
      <h2 className="section-title">{vendor.name}</h2>
      <p className="muted">{vendor.location} · Open {vendor.openHours}</p>

      <div className="sort-bar">
        <label htmlFor="sortBy">Sort by</label>
        <select id="sortBy" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="default">Default</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="popular">Most popular</option>
        </select>
      </div>

      <MenuList items={sortedMenu} />
    </section>
  )
}

export default VendorPage