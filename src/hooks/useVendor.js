import { useEffect, useState } from 'react'
import { subscribeToVendor, subscribeToMenu } from '../services/vendors.js'

// One vendor plus its (sorted) menu, both live. Two listeners, so two cleanups.
export function useVendor(vendorId, sortBy) {
  const [vendor, setVendor] = useState(undefined) // undefined = loading, null = not found
  const [menu, setMenu] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    const stopVendor = subscribeToVendor(vendorId, setVendor, (err) => setError(err.message))
    const stopMenu = subscribeToMenu(vendorId, sortBy, setMenu, (err) => setError(err.message))
    return () => { stopVendor(); stopMenu() }
  }, [vendorId, sortBy])

  return { vendor, menu, loading: vendor === undefined && !error, error }
}