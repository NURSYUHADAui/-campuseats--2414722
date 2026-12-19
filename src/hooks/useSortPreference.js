import { useState } from 'react'

// Personal feature (digit 2), Week 5 step: each signed-in user's sort choice is
// saved under ce-sort-<uid>. Guests get the default and nothing is saved.
function read(key) {
  if (!key) return 'default'
  try {
    return JSON.parse(localStorage.getItem(key)) ?? 'default'
  } catch {
    return 'default'
  }
}

export function useSortPreference(uid) {
  const key = uid ? `ce-sort-${uid}` : null
  const [state, setState] = useState(() => ({ key, value: read(key) }))

  // A different user signed in (or out): load that user's own value.
  const current = state.key === key ? state.value : read(key)

  function setSortBy(value) {
    setState({ key, value })
    if (key) localStorage.setItem(key, JSON.stringify(value))
  }

  return [current, setSortBy]
}