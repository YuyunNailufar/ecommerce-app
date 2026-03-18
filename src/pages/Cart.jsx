import { useCart } from '../context/CartContext';

export default function Cart() {
  const {
    items,
    totalPrice,
    removeItem,
    clearCart,
    increaseQty,
    decreaseQty
  } = useCart();

  if (items.length === 0) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>Keranjang kosong</h2>
        <p>Belum ada produk di keranjang.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '900px', margin: '0 auto' }}>
      <h2 style={{ marginBottom: '2rem' }}>Keranjang</h2>

      {items.map((item) => (
        <div
          key={item.id}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            padding: '1rem',
            borderBottom: '1px solid #333'
          }}
        >
          {/* IMAGE */}
          <img
            src={item.image}
            alt={item.title}
            style={{
              width: '80px',
              height: '80px',
              objectFit: 'contain',
              background: '#fff',
              borderRadius: '6px',
              padding: '5px'
            }}
          />

          {/* INFO */}
          <div style={{ flex: 1 }}>
            <h4 style={{ margin: '0 0 5px' }}>
              {item.title.substring(0, 40)}...
            </h4>

            <p style={{ margin: 0, color: '#aaa' }}>
              ${item.price.toFixed(2)} x {item.quantity}
            </p>
          </div>

          {/* QTY CONTROL */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <button onClick={() => decreaseQty(item.id)}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => increaseQty(item.id)}>+</button>
          </div>

          {/* SUBTOTAL */}
          <p style={{ fontWeight: 'bold' }}>
            ${(item.price * item.quantity).toFixed(2)}
          </p>

          {/* REMOVE */}
          <button
            onClick={() => removeItem(item.id)}
            style={{
              background: '#e74c3c',
              color: 'white',
              border: 'none',
              padding: '0.4rem 0.6rem',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Hapus
          </button>
        </div>
      ))}

      {/* TOTAL */}
      <div style={{ marginTop: '2rem', textAlign: 'right' }}>
        <h3>Total: ${totalPrice.toFixed(2)}</h3>

        <button
          onClick={clearCart}
          style={{
            padding: '0.7rem 2rem',
            background: '#27ae60',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            fontSize: '1rem',
            cursor: 'pointer'
          }}
        >
          Checkout
        </button>
      </div>
    </div>
  );
}