import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { formatRupiah } from "../utils";

const qtyBtnStyle = {
    width: "28px",
    height: "28px",
    borderRadius: "8px",
    border: "1px solid #1c1c1c",
    background: "transparent",
    cursor: "pointer",
};

export default function CartPage() {
    const { user } = useAuth();
    const { items, removeFromCart, updateQty, totalPrice } = useCart();

    return (
        <main style={{
            minHeight: "80dvh",
            paddingInline: "24px",
            paddingBottom: "24px",
            display: "flex",
            flexDirection: "column",
            gap: '16px'
        }}>

            <h1>
                Cart
            </h1>

            <p>
                {user ? `Halo, ${user.name}. ` : ""}Checkout barangmu.
            </p>

            {items.length === 0 && (
                <p>
                    Keranjangmu masih kosong.{" "}
                    <Link to="/products">Lihat produk</Link>
                </p>
            )}

            {items.length > 0 && (
                <>
                    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                        {items.map((item) => (
                            <div
                                key={item.id}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "16px",
                                    border: "1px solid #ddd",
                                    borderRadius: "12px",
                                    padding: "12px",
                                    flexWrap: "wrap",
                                }}
                            >
                                <img
                                    src={item.image}
                                    alt={"Image of " + item.name}
                                    style={{
                                        width: "72px",
                                        height: "72px",
                                        objectFit: "cover",
                                        borderRadius: "8px",
                                    }}
                                />

                                <div style={{ flex: 1, minWidth: "160px" }}>
                                    <p style={{ margin: 0, fontWeight: 600 }}>{item.name}</p>
                                    {item.category && (
                                        <p style={{ margin: 0, fontSize: "12px", color: "#666" }}>
                                            {item.category}
                                        </p>
                                    )}
                                    <p style={{ margin: 0, color: "#666" }}>
                                        {formatRupiah(item.price)}
                                    </p>
                                </div>

                                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                                    <button
                                        onClick={() => updateQty(item.id, item.qty - 1)}
                                        style={qtyBtnStyle}
                                        aria-label={`Kurangi jumlah ${item.name}`}
                                    >-</button>
                                    <span style={{ minWidth: "20px", textAlign: "center" }}>
                                        {item.qty}
                                    </span>
                                    <button
                                        onClick={() => updateQty(item.id, item.qty + 1)}
                                        style={qtyBtnStyle}
                                        aria-label={`Tambah jumlah ${item.name}`}
                                    >+</button>
                                </div>

                                <p style={{ minWidth: "120px", textAlign: "right", fontWeight: 600, margin: 0 }}>
                                    {formatRupiah(item.price * item.qty)}
                                </p>

                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    style={{
                                        background: "transparent",
                                        border: "none",
                                        color: "#c0392b",
                                        cursor: "pointer",
                                    }}
                                >
                                    Hapus
                                </button>
                            </div>
                        ))}
                    </div>

                    <div
                        style={{
                            display: "flex",
                            justifyContent: "flex-end",
                            alignItems: "center",
                            gap: "16px",
                            borderTop: "1px solid #ddd",
                            paddingTop: "16px",
                        }}
                    >
                        <p style={{ fontSize: "20px", fontWeight: 700, margin: 0 }}>
                            Total: {formatRupiah(totalPrice)}
                        </p>
                    </div>
                </>
            )}

        </main>
    )
}
