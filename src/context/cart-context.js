import { createContext } from 'react'

// null = "no provider above me"; useCart checks for this.
export const CartContext = createContext(null)