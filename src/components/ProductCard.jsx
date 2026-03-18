import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addItem } = useCart();

  return (
    <div style={{
      border: '1px solid #2c2c2c',
      borderRadius: '10px',
      padding: '1rem',
      display: 'flex',
      flexDirection: 'column',
      background: '#111',
      transition: '0.3s',
    }}>
      
      <img
        src={product.image}
        alt={product.title}
        style={{
          width: '100%',
          height: '200px',
          objectFit: 'contain',
          marginBottom: '10px'
        }}
      />

      <h3 style={{
        fontSize: '0.9rem',
        margin: '0.5rem 0',
        minHeight: '40px'
      }}>
        {product.title.substring(0, 50)}...
      </h3>

      <p style={{
        fontWeight: 'bold',
        color: '#f39c12',
        fontSize: '1.2rem'
      }}>
        ${product.price.toFixed(2)}
      </p>

      {/* 🔥 BUTTON AREA */}
      <div style={{
        display: 'flex',
        gap: '0.5rem',
        marginTop: 'auto'
      }}>
        
        <Link
          to={`/product/${product.id}`}
          style={{
            flex: 1,
            padding: '0.5rem',
            textAlign: 'center',
            background: '#2c3e50',
            color: 'white',
            borderRadius: '5px',
            textDecoration: 'none',
            fontSize: '0.85rem'
          }}
        >
          Detail
        </Link>

        <button
          onClick={() => addItem(product)}
          style={{
            flex: 1,
            padding: '0.5rem',
            background: '#27ae60',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '0.85rem'
          }}
        >
          + Keranjang
        </button>
      </div>
    </div>
  );
}