import { useEffect, useState } from 'react'

// Same shape as useState, but the value is saved to localStorage.
export function useLocalStorage(key, initialValue) {
  // The function form runs only on the first render, so localStorage is read once.
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved !== null ? JSON.parse(saved) : initialValue
    } catch {
      return initialValue // corrupted JSON: start fresh instead of crashing
    }
  })

  // Save whenever the value changes.
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // storage full or blocked: keep working in memory only
    }
  }, [key, value])

  return [value, setValue]
}