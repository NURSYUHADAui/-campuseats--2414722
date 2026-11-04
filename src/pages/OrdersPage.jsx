import { Link } from 'react-router'
import { useCart } from '../hooks/useCart.js'

function OrdersPage() {
  const { orders } = useCart()

  if (orders.length === 0) {
    return (
      <>
        <h2 className="section-title">My orders</h2>
        <p className="muted">
          No orders yet. <Link to="/">Browse vendors</Link>.
        </p>
      </>
    )
  }

  return (
    <>
      <h2 className="section-title">My orders</h2>
      <ul className="order-list">
        {orders.map((order) => (
          <li key={order.id} className="card">
            <div className="row">
              <h3>{order.placedAt}</h3>
              <strong>RM {order.total.toFixed(2)}</strong>
            </div>
            <p className="muted">
              {order.name} · Mahallah {order.mahallah} · Pickup {order.pickupTime}
            </p>
            <ul>
              {order.lines.map((line) => (
                <li key={line.item.id}>
                  {line.qty} × {line.item.name}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </>
  )
}

export default OrdersPage