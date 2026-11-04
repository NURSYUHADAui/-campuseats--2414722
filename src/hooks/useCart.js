import { useContext } from 'react'
import { CartContext } from '../context/cart-context.js'

// Every component gets the cart through this hook.
export function useCart() {
  const ctx = useContext(CartContext)
  if (ctx === null) {
    throw new Error('useCart must be used inside <CartProvider>')
  }
  return ctx
}