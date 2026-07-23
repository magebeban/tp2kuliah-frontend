import { formatRupiah } from "../utils"

export default function ProductCard({ data }) {
    const id = data._id || data.id;
    // Backend belum menyimpan URL gambar asli, jadi kita pakai placeholder
    // konsisten per produk berdasarkan id-nya (sama seperti pola mock di modul).
    const image = data.image || `https://picsum.photos/seed/${id}/400/400`;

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
                style={{
                    borderRadius: "12px",
                    paddingBlock: "12px",
                    fontSize: "18px",
                    background: "#1c1c1c",
                    color: "#fff",
                    border: "none"
                }}
            >Add To Cart</button>
        </div>
    )
}