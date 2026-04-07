import { useEffect } from "react";

export default function Toast({ message, type = "success", onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 1000);

    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColor = type === "success" ? "#704D3D" : "#704D3D";
  const icon = type === "success" ? "✓" : "✕";

  return (
    <div
      style={{
        position: "fixed",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        background: `linear-gradient(135deg, ${bgColor} 0%, #8B6F5A 100%)`,
        color: "white",
        padding: "1.5rem",
        borderRadius: "16px",
        boxShadow:
          "0 12px 48px rgba(112, 77, 61, 0.4), inset 0 1px 0 rgba(255,255,255,0.2)",
        width: "180px",
        height: "180px",
        animation: "popIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "0.8rem",
        fontFamily: "'Outfit'",
        textAlign: "center",
      }}
    >
      <span style={{ fontSize: "2.5rem", fontWeight: "800", lineHeight: "1" }}>
        {icon}
      </span>
      <span
        style={{
          fontSize: "0.85rem",
          fontWeight: "600",
          letterSpacing: "-0.3px",
          lineHeight: "1.2",
        }}
      >
        {message}
      </span>
      <style>{`
        @keyframes popIn {
          from {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.85);
          }
          to {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
          }
        }
      `}</style>
    </div>
  );
}
