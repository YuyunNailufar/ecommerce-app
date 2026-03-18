import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Header() {
  const { totalItems } = useCart();

  return (
    <header style={{
      background: '#1B4F72',
      color: 'white',
      padding: '1rem 2rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    }}>
      <Link to='/' style={{ color: 'white', textDecoration: 'none' }}>
        <h1>CBSE Store</h1>
      </Link>

      <nav style={{ display: 'flex', gap: '1.5rem' }}>
        <Link to='/'>Home</Link>
        <Link to='/cart'>Cart ({totalItems})</Link>
      </nav>
    </header>
  );
}