import { useState } from "react";
import { useCart } from "../context/CartContext";
import dayjs from "dayjs";
import { z } from "zod";
import Toast from "../components/Toast";

const checkoutSchema = z.object({
  name: z.string().min(3, "Nama minimal 3 karakter"),
  address: z.string().min(5, "Alamat minimal 5 karakter"),
  phone: z.string().min(10, "Nomor telepon minimal 10 digit"),
});

export default function Cart() {
  const { items, totalPrice, removeItem, clearCart, increaseQty, decreaseQty } =
    useCart();

  const [orderDate] = useState(dayjs().format("DD MMMM YYYY, HH:mm"));
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    phone: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCheckout = () => {
    const result = checkoutSchema.safeParse(formData);

    if (!result.success) {
      const fieldErrors = {};

      result.error.issues.forEach((err) => {
        fieldErrors[err.path[0]] = err.message;
      });

      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setShowToast(true);
    clearCart();
    setShowCheckoutForm(false);

    setFormData({
      name: "",
      address: "",
      phone: "",
    });
  };

  if (items.length === 0) {
    return (
      <div
        style={{
          padding: "3rem 2rem",
          textAlign: "center",
          minHeight: "80vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background:
            "linear-gradient(180deg, #FAFAFA 0%, #F0E6E1 50%, #FAFAFA 100%)",
        }}
      >
        <h2
          style={{
            color: "#704D3D",
            fontSize: "2rem",
            marginBottom: "1rem",
            fontFamily: "'Outfit'",
          }}
        >
          Keranjang kosong
        </h2>
        <p style={{ color: "#704D3D", fontSize: "1.1rem" }}>
          Belum ada produk di keranjang.
        </p>
      </div>
    );
  }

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
          message="Checkout berhasil! Terima kasih telah berbelanja."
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
            "radial-gradient(circle, rgba(112, 77, 61, 0.05) 0%, transparent 70%)",
          borderRadius: "50%",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      ></div>

      <div
        style={{
          position: "absolute",
          bottom: "-10%",
          right: "-15%",
          width: "400px",
          height: "400px",
          background:
            "radial-gradient(circle, rgba(112, 77, 61, 0.03) 0%, transparent 70%)",
          borderRadius: "50%",
          filter: "blur(70px)",
          pointerEvents: "none",
        }}
      ></div>

      {/* HEADER */}
      <div
        style={{
          marginBottom: "2.5rem",
          textAlign: "center",
          position: "relative",
          zIndex: 2,
          padding: "0 3rem",
        }}
      >
        <h2
          style={{
            marginBottom: "0.5rem",
            color: "#5C4E47",
            fontSize: "2.5rem",
            fontWeight: "800",
            fontFamily: "'Outfit'",
            letterSpacing: "-1px",
          }}
        >
          Keranjang Belanja
        </h2>
        <p
          style={{
            color: "#999999",
            margin: 0,
            fontSize: "0.9rem",
            fontWeight: "400",
          }}
        >
          Tanggal Order: {orderDate}
        </p>
      </div>

      {/* LIST ITEM */}
      <div
        style={{
          background:
            "linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.85) 100%)",
          borderRadius: "18px",
          border: "1px solid rgba(255, 255, 255, 0.5)",
          marginBottom: "2rem",
          margin: "0 3rem 2rem 3rem",
          boxShadow:
            "0 8px 32px rgba(0, 0, 0, 0.08), inset 0 1px 0 rgba(255,255,255,0.8)",
          backdropFilter: "blur(10px)",
          overflow: "hidden",
          position: "relative",
          zIndex: 2,
        }}
      >
        {items.map((item, index) => (
          <div
            key={item.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1.2rem",
              padding: "1.5rem 2rem",
              borderBottom:
                index !== items.length - 1 ? "1px solid #E8E0D8" : "none",
            }}
          >
            {/* IMAGE */}
            <img
              src={item.image}
              alt={item.title}
              style={{
                width: "100px",
                height: "100px",
                objectFit: "contain",
                background: "#F0E6E1",
                borderRadius: "8px",
                padding: "8px",
                flexShrink: 0,
              }}
            />

            {/* INFO */}
            <div style={{ flex: 1 }}>
              <h4
                style={{
                  margin: "0 0 8px",
                  color: "#704D3D",
                  fontWeight: "600",
                }}
              >
                {item.title.substring(0, 40)}...
              </h4>

              <p style={{ margin: 0, color: "#704D3D", fontWeight: "500" }}>
                ${item.price.toFixed(2)}
              </p>
            </div>

            {/* QTY CONTROL */}
            <div
              style={{ display: "flex", alignItems: "center", gap: "0.8rem" }}
            >
              <button
                onClick={() => decreaseQty(item.id)}
                style={{
                  background: "#F0E6E1",
                  color: "#704D3D",
                  border: "2px solid #D9C9C1",
                  padding: "0.4rem 0.8rem",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "600",
                  transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = "#704D3D";
                  e.target.style.color = "#FFFFFF";
                  e.target.style.transform = "scale(1.1)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = "#F0E6E1";
                  e.target.style.color = "#704D3D";
                  e.target.style.transform = "scale(1)";
                }}
              >
                −
              </button>
              <span
                style={{
                  minWidth: "30px",
                  textAlign: "center",
                  fontWeight: "600",
                  color: "#704D3D",
                }}
              >
                {item.quantity}
              </span>
              <button
                onClick={() => increaseQty(item.id)}
                style={{
                  background: "#F0E6E1",
                  color: "#704D3D",
                  border: "2px solid #D9C9C1",
                  padding: "0.4rem 0.8rem",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "600",
                  transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = "#704D3D";
                  e.target.style.color = "#FFFFFF";
                  e.target.style.transform = "scale(1.1)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = "#F0E6E1";
                  e.target.style.color = "#704D3D";
                  e.target.style.transform = "scale(1)";
                }}
              >
                +
              </button>
            </div>

            {/* SUBTOTAL */}
            <p
              style={{
                fontWeight: "bold",
                minWidth: "100px",
                textAlign: "right",
                color: "#704D3D",
                fontSize: "1.1rem",
                margin: 0,
              }}
            >
              ${(item.price * item.quantity).toFixed(2)}
            </p>

            {/* REMOVE */}
            <button
              onClick={() => removeItem(item.id)}
              title="Hapus item dari keranjang"
              style={{
                background: "#F0E6E1",
                color: "#704D3D",
                border: "2px solid #D9C9C1",
                padding: "0.5rem 0.8rem",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "600",
                transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "#704D3D";
                e.target.style.color = "#FFFFFF";
                e.target.style.transform = "scale(1.1)";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "#F0E6E1";
                e.target.style.color = "#704D3D";
                e.target.style.transform = "scale(1)";
              }}
            >
              Hapus
            </button>
          </div>
        ))}
      </div>

      {/* TOTAL */}
      <div
        style={{
          textAlign: "right",
          padding: "2rem 2.5rem",
          margin: "0 3rem 2rem 3rem",
          background:
            "linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0.8) 100%)",
          borderRadius: "18px",
          border: "1px solid rgba(112, 77, 61, 0.1)",
          position: "relative",
          zIndex: 2,
          backdropFilter: "blur(10px)",
        }}
      >
        <h3
          style={{
            color: "#5C4E47",
            marginBottom: "0",
            fontSize: "1.5rem",
            margin: 0,
            fontFamily: "'Outfit'",
            fontWeight: "800",
          }}
        >
          Total:{" "}
          <span style={{ color: "#704D3D" }}>${totalPrice.toFixed(2)}</span>
        </h3>

        {!showCheckoutForm && (
          <button
            onClick={() => setShowCheckoutForm(true)}
            style={{
              marginTop: "1.5rem",
              padding: "1rem 2.5rem",
              background:
                "linear-gradient(135deg, rgba(112, 77, 61, 0.9) 0%, rgba(112, 77, 61, 1) 100%)",
              color: "#FFFFFF",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              borderRadius: "12px",
              cursor: "pointer",
              fontSize: "1rem",
              fontWeight: "600",
              transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
              fontFamily: "'Outfit'",
              boxShadow:
                "0 8px 20px rgba(112, 77, 61, 0.2), inset 0 1px 0 rgba(255,255,255,0.15)",
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "translateY(-4px)";
              e.target.style.boxShadow =
                "0 12px 30px rgba(112, 77, 61, 0.3), inset 0 1px 0 rgba(255,255,255,0.2)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow =
                "0 8px 20px rgba(112, 77, 61, 0.2), inset 0 1px 0 rgba(255,255,255,0.15)";
            }}
          >
            Checkout
          </button>
        )}
      </div>

      {/* FORM CHECKOUT MUNCUL SETELAH KLIK */}
      {showCheckoutForm && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(112, 77, 61, 0.3)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
            backdropFilter: "blur(4px)",
          }}
        >
          <div
            style={{
              background: "linear-gradient(135deg, #FFFFFF 0%, #F5F5F5 100%)",
              padding: "2.5rem",
              borderRadius: "16px",
              width: "90%",
              maxWidth: "450px",
              border: "2px solid #D9C9C1",
              boxShadow: "0 16px 40px rgba(112, 77, 61, 0.2)",
            }}
          >
            <h3
              style={{
                marginBottom: "1.5rem",
                color: "#704D3D",
                fontSize: "1.5rem",
                fontWeight: "700",
                margin: "0 0 1.5rem 0",
              }}
            >
              Form Checkout
            </h3>

            {/* NAMA */}
            <div style={{ marginBottom: "1.2rem" }}>
              <label
                style={{
                  color: "#704D3D",
                  fontWeight: "600",
                  display: "block",
                  marginBottom: "0.5rem",
                }}
              >
                Nama Lengkap
              </label>
              <input
                type="text"
                name="name"
                placeholder="Masukkan nama..."
                value={formData.name}
                onChange={handleChange}
                style={{
                  width: "100%",
                  padding: "0.85rem 1rem",
                  borderRadius: "8px",
                  border: "2px solid #D9C9C1",
                  background: "#FFFFFF",
                  color: "#704D3D",
                  boxSizing: "border-box",
                  fontSize: "0.95rem",
                  transition: "all 0.3s ease",
                  outline: "none",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "#704D3D";
                  e.target.style.boxShadow =
                    "0 4px 12px rgba(112, 77, 61, 0.2)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "#D9C9C1";
                  e.target.style.boxShadow = "none";
                }}
              />
              {errors.name && (
                <p
                  style={{
                    color: "#704D3D",
                    fontSize: "0.85rem",
                    marginTop: "0.4rem",
                  }}
                >
                  {errors.name}
                </p>
              )}
            </div>

            {/* ALAMAT */}
            <div style={{ marginBottom: "1.2rem" }}>
              <label
                style={{
                  color: "#704D3D",
                  fontWeight: "600",
                  display: "block",
                  marginBottom: "0.5rem",
                }}
              >
                Alamat Pengiriman
              </label>
              <input
                type="text"
                name="address"
                placeholder="Masukkan alamat..."
                value={formData.address}
                onChange={handleChange}
                style={{
                  width: "100%",
                  padding: "0.85rem 1rem",
                  borderRadius: "8px",
                  border: "2px solid #D9C9C1",
                  background: "#FFFFFF",
                  color: "#704D3D",
                  boxSizing: "border-box",
                  fontSize: "0.95rem",
                  transition: "all 0.3s ease",
                  outline: "none",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "#704D3D";
                  e.target.style.boxShadow =
                    "0 4px 12px rgba(112, 77, 61, 0.2)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "#D9C9C1";
                  e.target.style.boxShadow = "none";
                }}
              />
              {errors.address && (
                <p
                  style={{
                    color: "#704D3D",
                    fontSize: "0.85rem",
                    marginTop: "0.4rem",
                  }}
                >
                  {errors.address}
                </p>
              )}
            </div>

            {/* TELEPON */}
            <div style={{ marginBottom: "1.5rem" }}>
              <label
                style={{
                  color: "#704D3D",
                  fontWeight: "600",
                  display: "block",
                  marginBottom: "0.5rem",
                }}
              >
                Nomor Telepon
              </label>
              <input
                type="text"
                name="phone"
                placeholder="Masukkan nomor telepon..."
                value={formData.phone}
                onChange={handleChange}
                style={{
                  width: "100%",
                  padding: "0.85rem 1rem",
                  borderRadius: "8px",
                  border: "2px solid #D9C9C1",
                  background: "#FFFFFF",
                  color: "#704D3D",
                  boxSizing: "border-box",
                  fontSize: "0.95rem",
                  transition: "all 0.3s ease",
                  outline: "none",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "#704D3D";
                  e.target.style.boxShadow =
                    "0 4px 12px rgba(112, 77, 61, 0.2)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "#D9C9C1";
                  e.target.style.boxShadow = "none";
                }}
              />
              {errors.phone && (
                <p
                  style={{
                    color: "#704D3D",
                    fontSize: "0.85rem",
                    marginTop: "0.4rem",
                  }}
                >
                  {errors.phone}
                </p>
              )}
            </div>

            {/* BUTTON */}
            <div style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
              <button
                onClick={handleCheckout}
                style={{
                  flex: 1,
                  padding: "0.9rem 1rem",
                  background:
                    "linear-gradient(135deg, #704D3D 0%, #8B6F5A 100%)",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontWeight: "700",
                  fontSize: "1rem",
                  transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
                  boxShadow:
                    "0 8px 20px rgba(112, 77, 61, 0.3), inset 0 1px 0 rgba(255,255,255,0.2)",
                  fontFamily: "'Outfit'",
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = "translateY(-3px) scale(1.02)";
                  e.target.style.boxShadow =
                    "0 12px 28px rgba(112, 77, 61, 0.5), inset 0 1px 0 rgba(255,255,255,0.3)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = "translateY(0) scale(1)";
                  e.target.style.boxShadow =
                    "0 8px 20px rgba(112, 77, 61, 0.3), inset 0 1px 0 rgba(255,255,255,0.2)";
                }}
              >
                Konfirmasi
              </button>

              <button
                onClick={() => {
                  setShowCheckoutForm(false);
                  setErrors({});
                }}
                style={{
                  flex: 1,
                  padding: "0.9rem 1rem",
                  background: "#F0E6E1",
                  color: "#704D3D",
                  border: "2px solid #D9C9C1",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontWeight: "700",
                  fontSize: "1rem",
                  transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
                  boxShadow: "0 4px 12px rgba(112, 77, 61, 0.1)",
                  fontFamily: "'Outfit'",
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = "translateY(-2px) scale(1.02)";
                  e.target.style.boxShadow =
                    "0 8px 20px rgba(112, 77, 61, 0.2)";
                  e.target.style.background = "#D9C9C1";
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = "translateY(0) scale(1)";
                  e.target.style.boxShadow =
                    "0 4px 12px rgba(112, 77, 61, 0.1)";
                  e.target.style.background = "#F0E6E1";
                }}
              >
                Batal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
