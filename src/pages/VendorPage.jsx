import { useMemo } from 'react'
import { Link, useParams } from 'react-router'
import { useVendor } from '../hooks/useVendor.js'
import { useAuth } from '../hooks/useAuth.js'
import { useSortPreference } from '../hooks/useSortPreference.js'
import MenuList from '../components/MenuList.jsx'
import SortSelect from '../components/SortSelect.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'
import { sortMenu } from '../features.js'

function VendorPage() {
  const { id } = useParams()
  const { user } = useAuth()
  // Personal feature: each user's sort choice (ce-sort-<uid>); Firestore sorts the query.
  const [sortBy, setSortBy] = useSortPreference(user?.uid)
  const { vendor, menu, loading, error } = useVendor(id, sortBy)

  // Each cart line must know its vendor and the vendor's owner (for the order rules).
  // sortMenu keeps the same order while a local write is still pending.
  const items = useMemo(
    () => sortMenu(menu, sortBy).map((item) => ({
      ...item, vendorName: vendor?.name, vendorOwnerUid: vendor?.ownerUid ?? null,
    })),
    [menu, sortBy, vendor?.name, vendor?.ownerUid],
  )

  // All hooks are above this line.
  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />
  if (!vendor) return <p>Vendor not found. <Link to="/">Back to vendors</Link></p>

  return (
    <section>
      <p><Link to="/">← All vendors</Link></p>
      <h2 className="section-title">{vendor.name}</h2>
      <p className="muted">{vendor.location} · Open {vendor.openHours}</p>
      <SortSelect value={sortBy} onChange={setSortBy} />
      <MenuList items={items} />
    </section>
  )
}

export default VendorPage