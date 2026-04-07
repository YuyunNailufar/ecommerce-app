import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProductById } from "../services/api";
import { useCart } from "../context/CartContext";
import Loading from "../components/Loading";
import Toast from "../components/Toast";

export default function ProductDetail() {
  const { id } = useParams();
  const { addItem } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  if (loading) return <Loading />;
  if (!product)
    return (
      <p style={{ textAlign: "center", color: "#704D3D", fontSize: "1.2rem" }}>
        Produk tidak ditemukan
      </p>
    );

  return (
    <div
      style={{
        padding: "2rem 0",
        width: "100%",
        minHeight: "100vh",
        background: "#FAFAFA",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {showToast && (
        <Toast
          message="Berhasil ditambahkan ke keranjang!"
          type="success"
          onClose={() => setShowToast(false)}
        />
      )}
      <div
        style={{
          position: "absolute",
          top: "-15%",
          left: "-10%",
          width: "400px",
          height: "400px",
          background:
            "radial-gradient(circle, rgba(139, 115, 85, 0.05) 0%, transparent 70%)",
          borderRadius: "50%",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      ></div>

      <div
        style={{
          background:
            "linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.85) 100%)",
          borderRadius: "22px",
          border: "1px solid rgba(255, 255, 255, 0.5)",
          padding: "2.5rem",
          margin: "0 3rem",
          boxShadow:
            "0 8px 32px rgba(0, 0, 0, 0.08), inset 0 1px 0 rgba(255,255,255,0.8)",
          backdropFilter: "blur(10px)",
          position: "relative",
          zIndex: 2,
        }}
      >
        <h2
          style={{
            color: "#5C4E47",
            fontSize: "2rem",
            fontWeight: "800",
            marginBottom: "1.5rem",
            fontFamily: "'Outfit'",
            letterSpacing: "-1px",
          }}
        >
          {product.title}
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "2rem",
            alignItems: "start",
          }}
        >
          {/* IMAGE */}
          <div
            style={{
              background: "linear-gradient(135deg, #F5F5F5 0%, #EBEBEB 100%)",
              borderRadius: "12px",
              padding: "2rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              minHeight: "300px",
            }}
          >
            <img
              src={product.image}
              alt={product.title}
              style={{ width: "100%", maxWidth: "250px", objectFit: "contain" }}
            />
          </div>

          {/* INFO */}
          <div>
            <div style={{ marginBottom: "1.5rem" }}>
              <h3
                style={{
                  color: "#704D3D",
                  fontSize: "0.85rem",
                  margin: "0 0 0.5rem 0",
                  textTransform: "uppercase",
                  fontWeight: "600",
                  letterSpacing: "0.5px",
                }}
              >
                Kategori
              </h3>
              <p
                style={{
                  color: "#5C4E47",
                  fontSize: "1.1rem",
                  margin: 0,
                  fontWeight: "500",
                }}
              >
                {product.category}
              </p>
            </div>

            <div style={{ marginBottom: "1.5rem" }}>
              <h3
                style={{
                  color: "#704D3D",
                  fontSize: "0.85rem",
                  margin: "0 0 0.5rem 0",
                  textTransform: "uppercase",
                  fontWeight: "600",
                  letterSpacing: "0.5px",
                }}
              >
                Deskripsi
              </h3>
              <p style={{ color: "#5C4E47", lineHeight: "1.6", margin: 0 }}>
                {product.description}
              </p>
            </div>

            <div
              style={{
                background:
                  "linear-gradient(135deg, rgba(139, 115, 85, 0.08) 0%, rgba(139, 115, 85, 0.03) 100%)",
                padding: "1.5rem",
                borderRadius: "12px",
                border: "1px solid rgba(139, 115, 85, 0.1)",
                marginBottom: "1.5rem",
              }}
            >
              <p
                style={{
                  fontSize: "0.85rem",
                  color: "#704D3D",
                  margin: "0 0 0.5rem 0",
                  fontWeight: "600",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                }}
              >
                Harga
              </p>
              <h3
                style={{
                  color: "#704D3D",
                  fontSize: "2rem",
                  margin: 0,
                  fontWeight: "700",
                }}
              >
                ${product.price.toFixed(2)}
              </h3>
            </div>

            <button
              onClick={() => {
                addItem(product);
                setShowToast(true);
              }}
              style={{
                width: "100%",
                padding: "1rem 1.5rem",
                background:
                  "linear-gradient(135deg, rgba(139, 115, 85, 0.9) 0%, rgba(139, 115, 85, 1) 100%)",
                color: "#FFFFFF",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                borderRadius: "10px",
                cursor: "pointer",
                fontSize: "1rem",
                fontWeight: "600",
                transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
                boxShadow:
                  "0 8px 20px rgba(139, 115, 85, 0.2), inset 0 1px 0 rgba(255,255,255,0.15)",
                fontFamily: "'Outfit'",
                letterSpacing: "-0.2px",
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = "translateY(-3px)";
                e.target.style.boxShadow =
                  "0 12px 30px rgba(139, 115, 85, 0.3), inset 0 1px 0 rgba(255,255,255,0.2)";
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = "translateY(0) scale(1)";
                e.target.style.boxShadow =
                  "0 8px 20px rgba(252, 221, 11, 0.3), inset 0 1px 0 rgba(255,255,255,0.4)";
              }}
            >
              Tambah ke Keranjang
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
