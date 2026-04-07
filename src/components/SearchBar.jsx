export default function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Cari produk..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      style={{
        padding: "0.95rem 1.3rem",
        marginBottom: "1.5rem",
        width: "100%",
        borderRadius: "12px",
        border: "1px solid rgba(139, 115, 85, 0.2)",
        background: "rgba(255, 255, 255, 0.8)",
        backdropFilter: "blur(10px)",
        color: "#5C4E47",
        fontSize: "0.95rem",
        fontFamily: "'Poppins'",
        boxSizing: "border-box",
        transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
        outline: "none",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
      }}
      onFocus={(e) => {
        e.target.style.borderColor = "#704D3D";
        e.target.style.boxShadow =
          "0 8px 25px rgba(139, 115, 85, 0.15), inset 0 1px 3px rgba(0,0,0,0.05)";
        e.target.style.background = "rgba(255, 255, 255, 0.95)";
      }}
      onBlur={(e) => {
        e.target.style.borderColor = "rgba(139, 115, 85, 0.2)";
        e.target.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.05)";
        e.target.style.background = "rgba(255, 255, 255, 0.8)";
      }}
    />
  );
}
