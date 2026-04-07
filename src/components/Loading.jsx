export default function Loading() {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "4rem 2rem",
        minHeight: "80vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(180deg, #FAFAFA 0%, #F5F5F5 50%, #FAFAFA 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "-20%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "400px",
          height: "400px",
          background:
            "radial-gradient(circle, rgba(255, 93, 91, 0.2) 0%, transparent 70%)",
          borderRadius: "50%",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      ></div>

      <div
        style={{
          padding: "2.5rem",
          background: "linear-gradient(135deg, #704D3D 0%, #8B6F5A 100%)",
          borderRadius: "20px",
          marginBottom: "2rem",
          animation: "spin 3s linear infinite",
          width: "80px",
          height: "80px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow:
            "0 20px 40px rgba(255, 93, 91, 0.25), inset 0 1px 0 rgba(255,255,255,0.2)",
          position: "relative",
          zIndex: 2,
        }}
      >
        <div
          style={{
            width: "45px",
            height: "45px",
            border: "4px solid rgba(255, 255, 255, 0.3)",
            borderTop: "4px solid white",
            borderRadius: "50%",
          }}
        ></div>
      </div>
      <p
        style={{
          color: "#704D3D",
          fontSize: "1.2rem",
          fontWeight: "700",
          margin: 0,
          fontFamily: "'Outfit'",
          letterSpacing: "-0.5px",
          position: "relative",
          zIndex: 2,
        }}
      >
        Memuat data...
      </p>
      <style>{`
        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
