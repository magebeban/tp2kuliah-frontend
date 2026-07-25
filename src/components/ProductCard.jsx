import { useState } from "react";
import { formatRupiah } from "../utils"
import { useCart } from "../context/CartContext";

export default function ProductCard({ data }) {
    const id = data._id || data.id;
    // Backend belum menyimpan URL gambar asli
    // konsisten per produk berdasarkan id-nya (sama seperti pola mock di modul).
    const image = data.image || `https://picsum.photos/seed/${id}/400/400`;
    const { addToCart } = useCart();
    const [justAdded, setJustAdded] = useState(false);

    function handleAddToCart() {
        addToCart(data);
        setJustAdded(true);
        setTimeout(() => setJustAdded(false), 1200);
    }

    return (
        <div style={{
            border: "1px solid #1d1d1d",
            borderRadius: "16px",
            width: "250px",
            maxWidth: "250px",
            padding: "16px",
            background: "#fff",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
        }}>
            <img
                src={image}
                alt={"Image of " + data.name}
                style={{
                    width: "100%",
                    aspectRatio: "1/1",
                    objectFit: "cover",
                    borderRadius: "16px"
                }}
            />

            {data.category && (
                <p style={{
                    fontSize: "12px",
                    fontWeight: "600",
                    textTransform: "uppercase",
                    letterSpacing: 0.5,
                    color: "#666",
                    margin: 0,
                }}>{data.category}</p>
            )}

            <p
                style={{
                    fontSize: "24px",
                    fontWeight: "600",
                    letterSpacing: 0.1,
                }}
            >{data.name}</p>

            <p style={{
                fontSize: "18px",
                fontWeight: "500",
                letterSpacing: 0.1,
            }}
            >{formatRupiah(data.price)}</p>

            <button
                onClick={handleAddToCart}
                style={{
                    borderRadius: "12px",
                    paddingBlock: "12px",
                    fontSize: "18px",
                    background: justAdded ? "#2e7d32" : "#1c1c1c",
                    color: "#fff",
                    border: "none",
                    cursor: "pointer"
                }}
            >{justAdded ? "Ditambahkan ✓" : "Add To Cart"}</button>
        </div>
    )
}
