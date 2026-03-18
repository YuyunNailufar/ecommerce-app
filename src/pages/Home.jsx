import { useState, useEffect } from 'react';
import { getProducts, getCategories } from '../services/api';
import ProductCard from '../components/ProductCard';
import Loading from '../components/Loading';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const [productsData, categoriesData] = await Promise.all([
          getProducts(),
          getCategories(),
        ]);

        setProducts(productsData);
        setCategories(categoriesData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  // 🔍 FILTER KATEGORI
  const filteredProducts =
    selectedCategory === 'all'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  // 🔍 FILTER SEARCH
  const finalProducts = filteredProducts.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <Loading />;

  return (
    <div style={{ padding: '2rem' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
        Katalog Produk
      </h2>

      {/* 🔍 SEARCH + FILTER */}
      <div
        style={{
          maxWidth: '800px',
          margin: '0 auto',
          marginBottom: '2rem',
        }}
      >
        {/* SEARCH */}
        <input
          type="text"
          placeholder="Cari produk..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: '100%',
            padding: '0.75rem 1rem',
            borderRadius: '8px',
            border: '1px solid #333',
            background: '#1a1a1a',
            color: 'white',
            outline: 'none',
            fontSize: '0.95rem',
            marginBottom: '1rem',
          }}
        />

        {/* KATEGORI */}
        <div
          style={{
            display: 'flex',
            gap: '0.5rem',
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}
        >
          <button
            onClick={() => setSelectedCategory('all')}
            style={{
              padding: '0.4rem 0.9rem',
              borderRadius: '20px',
              border: 'none',
              cursor: 'pointer',
              background:
                selectedCategory === 'all' ? '#3498db' : '#2c2c2c',
              color: 'white',
              fontSize: '0.8rem',
            }}
          >
            Semua
          </button>

          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: '0.4rem 0.9rem',
                borderRadius: '20px',
                border: 'none',
                cursor: 'pointer',
                background:
                  selectedCategory === cat ? '#3498db' : '#2c2c2c',
                color: 'white',
                fontSize: '0.8rem',
                textTransform: 'capitalize',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 🛒 GRID PRODUK */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns:
            'repeat(auto-fill, minmax(250px, 1fr))',
          gap: '1rem',
        }}
      >
        {finalProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}