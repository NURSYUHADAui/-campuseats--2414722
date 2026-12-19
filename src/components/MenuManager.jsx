import { useState } from 'react'
import { useSubscription } from '../hooks/useSubscription.js'
import {
  subscribeToMenu, addMenuItem, setItemAvailable, setItemPopularity, deleteMenuItem,
} from '../services/vendors.js'

const EMPTY = { name: '', description: '', price: '', category: '', popularity: '0', photoUrl: '' }
const FIELDS = ['name', 'description', 'price', 'category', 'popularity', 'photoUrl']
const NUMBER_FIELDS = ['price', 'popularity']

function MenuManager({ vendorId }) {
  const { data: menu } = useSubscription(subscribeToMenu, [vendorId, 'popular'], [])
  const [values, setValues] = useState(EMPTY)
  const [error, setError] = useState('')

  const handleChange = (e) => setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  async function handleAdd(e) {
    e.preventDefault()
    const price = Number(values.price)
    const popularity = Number(values.popularity) || 0
    if (!values.name.trim() || !(price > 0)) return setError('Name and a price above 0 are required.')
    setError('')
    try {
      await addMenuItem(vendorId, { ...values, name: values.name.trim(), price, popularity })
      setValues(EMPTY)
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="dash-grid">
      <ul className="card cart-list">
        {menu.map((item) => (
          <li key={item.id} className="cart-line">
            <p className="cart-name">{item.name} · RM {Number(item.price).toFixed(2)}</p>
            {/* Personal feature (digit 2), Week 7: the owner sets popularity */}
            <label>
              Popularity{' '}
              <input type="number" min="0" className="pop-input" value={item.popularity ?? 0}
                onChange={(e) => setItemPopularity(vendorId, item.id, Number(e.target.value) || 0)} />
            </label>
            <label>
              <input type="checkbox" checked={item.available}
                onChange={(e) => setItemAvailable(vendorId, item.id, e.target.checked)} /> Available
            </label>
            <button type="button" className="link danger" onClick={() => deleteMenuItem(vendorId, item.id)}>Delete</button>
          </li>
        ))}
      </ul>
      <form className="card form" onSubmit={handleAdd}>
        <h3>Add an item</h3>
        {FIELDS.map((f) => (
          <input key={f} name={f} aria-label={f}
            placeholder={f === 'photoUrl' ? 'Photo link (optional)' : f}
            type={NUMBER_FIELDS.includes(f) ? 'number' : 'text'} value={values[f]} onChange={handleChange} />
        ))}
        {error && <p className="field-error" role="alert">{error}</p>}
        <button type="submit" className="btn">Add item</button>
      </form>
    </div>
  )
}

export default MenuManager