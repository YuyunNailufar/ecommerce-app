import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import Toast from "./Toast";

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const [showToast, setShowToast] = useState(false);

  const handleAddToCart = () => {
    addItem(product);
    setShowToast(true);
  };

  return (
    <>
      {showToast && (
        <Toast
          message="Berhasil ditambahkan ke keranjang!"
          type="success"
          onClose={() => setShowToast(false)}
        />
      )}

      <div
        style={{
          background:
            "linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.8) 100%)",
          border: "1px solid rgba(255, 255, 255, 0.5)",
          borderRadius: "20px",
          padding: "1.3rem",
          textAlign: "center",
          boxShadow:
            "0 8px 32px rgba(0, 0, 0, 0.08), inset 0 1px 0 rgba(255,255,255,0.8)",
          backdropFilter: "blur(10px)",
          transition: "all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)",
          cursor: "pointer",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-10px) scale(1.02)";
          e.currentTarget.style.boxShadow =
            "0 16px 40px rgba(0, 0, 0, 0.12), inset 0 1px 0 rgba(255,255,255,0.9)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0) scale(1)";
          e.currentTarget.style.boxShadow =
            "0 8px 32px rgba(0, 0, 0, 0.08), inset 0 1px 0 rgba(255,255,255,0.8)";
        }}
      >
        <div
          style={{
            width: "100%",
            height: "200px",
            background: "linear-gradient(135deg, #F5F5F5 0%, #EBEBEB 100%)",
            borderRadius: "14px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "1rem",
            overflow: "hidden",
            boxShadow:
              "0 4px 12px rgba(0, 0, 0, 0.06), inset 0 1px 3px rgba(255,255,255,0.5)",
          }}
        >
          <img
            src={product.image}
            alt={product.title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
            }}
          />
        </div>

        <h3
          style={{
            margin: "0.8rem 0 0.5rem",
            fontSize: "0.95rem",
            fontWeight: "600",
            color: "#5C4E47",
            fontFamily: "'Outfit'",
            letterSpacing: "-0.3px",
            lineHeight: "1.3",
          }}
        >
          {product.title.substring(0, 50)}
        </h3>

        <p
          style={{
            fontSize: "0.8rem",
            color: "#999999",
            margin: "0.3rem 0 1rem",
            fontWeight: "500",
            fontFamily: "'Poppins'",
            opacity: 0.8,
            textTransform: "capitalize",
          }}
        >
          {product.category}
        </p>

        <p
          style={{
            fontWeight: "800",
            color: "#704D3D",
            fontSize: "1.3rem",
            margin: "0.8rem 0",
            letterSpacing: "-0.3px",
            fontFamily: "'Outfit'",
          }}
        >
          ${product.price.toFixed(2)}
        </p>

        <div style={{ display: "flex", gap: "0.8rem", marginTop: "1.2rem" }}>
          <button
            onClick={handleAddToCart}
            style={{
              flex: 1,
              padding: "0.8rem 1rem",
              background: "linear-gradient(135deg, #704D3D 0%, #8B6F5A 100%)",
              color: "#FFFFFF",
              border: "none",
              borderRadius: "10px",
              fontWeight: "700",
              fontSize: "0.95rem",
              cursor: "pointer",
              transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
              boxShadow:
                "0 8px 20px rgba(112, 77, 61, 0.3), inset 0 1px 0 rgba(255,255,255,0.4)",
              fontFamily: "'Outfit'",
              letterSpacing: "-0.3px",
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "translateY(-2px)";
              e.target.style.boxShadow =
                "0 8px 25px rgba(92, 78, 71, 0.35), inset 0 1px 0 rgba(255,255,255,0.2)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow =
                "0 4px 15px rgba(92, 78, 71, 0.2), inset 0 1px 0 rgba(255,255,255,0.15)";
            }}
          >
            Tambah
          </button>

          <Link
            to={`/product/${product.id}`}
            style={{ flex: 1, textDecoration: "none" }}
          >
            <button
              style={{
                width: "100%",
                padding: "0.8rem 1rem",
                background:
                  "linear-gradient(135deg, rgba(180, 160, 140, 0.85) 0%, rgba(180, 160, 140, 0.95) 100%)",
                color: "#FFFFFF",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                borderRadius: "10px",
                fontWeight: "600",
                fontSize: "0.9rem",
                cursor: "pointer",
                transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
                boxShadow:
                  "0 4px 15px rgba(139, 115, 85, 0.15), inset 0 1px 0 rgba(255,255,255,0.15)",
                fontFamily: "'Outfit'",
                letterSpacing: "-0.2px",
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow =
                  "0 8px 25px rgba(139, 115, 85, 0.25), inset 0 1px 0 rgba(255,255,255,0.2)";
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow =
                  "0 4px 15px rgba(139, 115, 85, 0.15), inset 0 1px 0 rgba(255,255,255,0.15)";
              }}
            >
              Detail
            </button>
          </Link>
        </div>
      </div>
    </>
  );
}
