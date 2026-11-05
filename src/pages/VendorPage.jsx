import { Link, useParams } from 'react-router'
import { useVendors } from '../hooks/useVendors.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import MenuList from '../components/MenuList.jsx'
import SortSelect from '../components/SortSelect.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'
import { sortMenu } from '../utils/sortMenu.js'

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

  const sortedMenu = sortMenu(vendor.menu, sortBy) // a sorted copy, never the original

  return (
    <section>
      <p><Link to="/">← All vendors</Link></p>
      <h2 className="section-title">{vendor.name}</h2>
      <p className="muted">{vendor.location} · Open {vendor.openHours}</p>

      <SortSelect value={sortBy} onChange={setSortBy} />

      <MenuList items={sortedMenu} />
    </section>
  )
}

export default VendorPage