import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { totalItems } = useCart();

  return (
    <header
      style={{
        background:
          "linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.85) 100%)",
        color: "#5C4E47",
        padding: "1.4rem 3rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow:
          "0 8px 24px rgba(0, 0, 0, 0.08), inset 0 1px 0 rgba(255,255,255,0.8)",
        backdropFilter: "blur(10px)",
        position: "relative",
        overflow: "hidden",
        borderBottom: "1px solid rgba(139, 115, 85, 0.1)",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "-50%",
          right: "-20%",
          width: "500px",
          height: "500px",
          background:
            "radial-gradient(circle, rgba(139, 115, 85, 0.05) 0%, transparent 70%)",
          borderRadius: "50%",
          filter: "blur(80px)",
          pointerEvents: "none",
        }}
      ></div>

      <Link
        to="/"
        style={{
          color: "#704D3D",
          textDecoration: "none",
          position: "relative",
          zIndex: 1,
          display: "flex",
          alignItems: "center",
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: "2rem",
            fontWeight: "800",
            fontFamily: "'Outfit'",
            letterSpacing: "-1px",
            color: "#704D3D",
          }}
        >
          Nuyaw Store
        </h1>
      </Link>

      <nav
        style={{
          display: "flex",
          gap: "2.5rem",
          position: "relative",
          zIndex: 1,
          alignItems: "center",
        }}
      >
        <Link
          to="/"
          style={{
            color: "#704D3D",
            textDecoration: "none",
            fontSize: "1rem",
            fontWeight: "600",
            transition: "all 0.3s ease",
            opacity: 0.85,
          }}
          onMouseEnter={(e) => {
            e.target.style.opacity = "1";
          }}
          onMouseLeave={(e) => {
            e.target.style.opacity = "0.85";
          }}
        >
          Home
        </Link>
        <Link
          to="/cart"
          style={{
            color: "#FFFFFF",
            textDecoration: "none",
            fontSize: "1rem",
            backgroundColor: "#704D3D",
            padding: "0.6rem 1.2rem",
            borderRadius: "12px",
            fontWeight: "600",
            transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
            boxShadow:
              "0 4px 12px rgba(112, 77, 61, 0.2), inset 0 1px 0 rgba(255,255,255,0.15)",
            border: "none",
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = "translateY(-3px) scale(1.08)";
            e.target.style.boxShadow = "0 12px 30px rgba(112, 77, 61, 0.5)";
            e.target.style.backgroundColor = "#8B6F5A";
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "translateY(0) scale(1)";
            e.target.style.boxShadow = "0 8px 20px rgba(112, 77, 61, 0.35)";
            e.target.style.backgroundColor = "#704D3D";
          }}
        >
          Cart ({totalItems})
        </Link>
      </nav>
    </header>
  );
}
