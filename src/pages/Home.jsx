import { useState, useEffect } from "react";
import { getProducts, getCategories } from "../services/api";
import ProductCard from "../components/ProductCard";
import Loading from "../components/Loading";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [search, setSearch] = useState("");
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
    selectedCategory === "all"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  // 🔍 FILTER SEARCH
  const finalProducts = filteredProducts.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase()),
  );

  if (loading) return <Loading />;

  return (
    <div
      style={{
        padding: "2rem 0",
        minHeight: "100vh",
        background: "#FAFAFA",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "-20%",
          left: "-10%",
          width: "500px",
          height: "500px",
          background:
            "radial-gradient(circle, rgba(139, 115, 85, 0.05) 0%, transparent 70%)",
          borderRadius: "50%",
          filter: "blur(80px)",
          pointerEvents: "none",
        }}
      ></div>

      <div
        style={{
          position: "absolute",
          bottom: "-15%",
          right: "-15%",
          width: "500px",
          height: "500px",
          background:
            "radial-gradient(circle, rgba(139, 115, 85, 0.03) 0%, transparent 70%)",
          borderRadius: "50%",
          filter: "blur(80px)",
          pointerEvents: "none",
        }}
      ></div>

      <h2
        style={{
          textAlign: "center",
          marginBottom: "2rem",
          color: "#5C4E47",
          fontSize: "2.5rem",
          fontWeight: "800",
          paddingLeft: "2rem",
          paddingRight: "2rem",
          fontFamily: "'Outfit'",
          letterSpacing: "-1px",
          position: "relative",
          zIndex: 2,
        }}
      >
        Katalog Produk
      </h2>

      {/* SEARCH + FILTER */}
      <div
        style={{
          width: "100%",
          marginBottom: "3rem",
          padding: "2.5rem 3rem",
          background:
            "linear-gradient(135deg, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0.6) 100%)",
          boxSizing: "border-box",
          borderBottom: "1px solid rgba(139, 115, 85, 0.1)",
          position: "relative",
          zIndex: 2,
          backdropFilter: "blur(10px)",
        }}
      >
        {/* SEARCH */}
        <input
          type="text"
          placeholder="Cari produk..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "100%",
            padding: "1rem 1.5rem",
            borderRadius: "12px",
            border: "1px solid rgba(139, 115, 85, 0.2)",
            background: "rgba(255, 255, 255, 0.8)",
            color: "#5C4E47",
            outline: "none",
            fontSize: "1rem",
            marginBottom: "1.5rem",
            boxSizing: "border-box",
            transition: "all 0.3s ease",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
            fontFamily: "'Outfit'",
            fontWeight: "400",
            backdropFilter: "blur(10px)",
          }}
          onFocus={(e) => {
            e.target.style.borderColor = "#704D3D";
            e.target.style.boxShadow =
              "0 8px 25px rgba(139, 115, 85, 0.15), inset 0 0 0 3px rgba(139, 115, 85, 0.05)";
            e.target.style.background = "rgba(255, 255, 255, 0.95)";
          }}
          onBlur={(e) => {
            e.target.style.borderColor = "rgba(139, 115, 85, 0.2)";
            e.target.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.05)";
            e.target.style.background = "rgba(255, 255, 255, 0.8)";
          }}
        />

        {/* KATEGORI */}
        <div
          style={{
            display: "flex",
            gap: "0.8rem",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <button
            onClick={() => setSelectedCategory("all")}
            style={{
              padding: "0.7rem 1.4rem",
              borderRadius: "12px",
              border:
                selectedCategory === "all"
                  ? "1.5px solid #704D3D"
                  : "1.5px solid rgba(112, 77, 61, 0.3)",
              cursor: "pointer",
              background:
                selectedCategory === "all"
                  ? "rgba(139, 115, 85, 0.95)"
                  : "rgba(255, 255, 255, 0.8)",
              color: selectedCategory === "all" ? "#FFFFFF" : "#5C4E47",
              fontSize: "0.9rem",
              fontWeight: "600",
              transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
              fontFamily: "'Outfit'",
              boxShadow:
                selectedCategory === "all"
                  ? "0 4px 12px rgba(139, 115, 85, 0.2)"
                  : "0 2px 6px rgba(0, 0, 0, 0.05)",
              backdropFilter: "blur(10px)",
            }}
            onMouseEnter={(e) => {
              if (selectedCategory !== "all") {
                e.target.style.background = "rgba(139, 115, 85, 0.1)";
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = "0 6px 12px rgba(139, 115, 85, 0.1)";
              } else {
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow =
                  "0 8px 16px rgba(139, 115, 85, 0.25)";
              }
            }}
            onMouseLeave={(e) => {
              if (selectedCategory !== "all") {
                e.target.style.background = "rgba(255, 255, 255, 0.8)";
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "0 2px 6px rgba(0, 0, 0, 0.05)";
              } else {
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "0 4px 12px rgba(139, 115, 85, 0.2)";
              }
            }}
          >
            Semua
          </button>

          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: "0.7rem 1.4rem",
                borderRadius: "12px",
                border:
                  selectedCategory === cat
                    ? "1.5px solid #704D3D"
                    : "1.5px solid rgba(112, 77, 61, 0.3)",
                cursor: "pointer",
                background:
                  selectedCategory === cat
                    ? "rgba(139, 115, 85, 0.95)"
                    : "rgba(255, 255, 255, 0.8)",
                color: selectedCategory === cat ? "#FFFFFF" : "#5C4E47",
                fontSize: "0.9rem",
                fontWeight: "600",
                textTransform: "capitalize",
                transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
                fontFamily: "'Outfit'",
                boxShadow:
                  selectedCategory === cat
                    ? "0 4px 12px rgba(139, 115, 85, 0.2)"
                    : "0 2px 6px rgba(0, 0, 0, 0.05)",
                backdropFilter: "blur(10px)",
              }}
              onMouseEnter={(e) => {
                if (selectedCategory !== cat) {
                  e.target.style.background = "rgba(139, 115, 85, 0.1)";
                  e.target.style.transform = "translateY(-2px)";
                  e.target.style.boxShadow =
                    "0 6px 12px rgba(139, 115, 85, 0.1)";
                } else {
                  e.target.style.transform = "translateY(-2px)";
                  e.target.style.boxShadow =
                    "0 8px 16px rgba(139, 115, 85, 0.25)";
                }
              }}
              onMouseLeave={(e) => {
                if (selectedCategory !== cat) {
                  e.target.style.background = "rgba(255, 255, 255, 0.8)";
                  e.target.style.transform = "translateY(0)";
                  e.target.style.boxShadow = "0 2px 6px rgba(0, 0, 0, 0.05)";
                } else {
                  e.target.style.transform = "translateY(0)";
                  e.target.style.boxShadow =
                    "0 4px 12px rgba(139, 115, 85, 0.2)";
                }
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* GRID PRODUK */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)",
          gap: "1.5rem",
          padding: "0 3rem",
        }}
      >
        {finalProducts.length > 0 ? (
          finalProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <div
            style={{
              gridColumn: "1 / -1",
              textAlign: "center",
              padding: "2rem",
              color: "#7766C6",
              fontSize: "1.1rem",
              fontWeight: "500",
            }}
          >
            Produk tidak ditemukan
          </div>
        )}
      </div>
    </div>
  );
}
