import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../api/products";

export default function HomePage() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let isMounted = true;

        async function fetchFeatured() {
            try {
                setLoading(true);
                setError(null);
                const data = await getProducts();
                if (isMounted) setProducts(data.slice(0, 3));
            } catch (err) {
                if (isMounted) {
                    setError("Gagal memuat produk dari server.");
                }
            } finally {
                if (isMounted) setLoading(false);
            }
        }

        fetchFeatured();

        return () => {
            isMounted = false;
        };
    }, []);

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
                Selamat datang di Online Shop!
            </h1>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <h2 style={{ margin: 0 }}>Produk Pilihan</h2>
                <Link to="/products">Lihat semua produk &rarr;</Link>
            </div>

            {loading && <p>Memuat produk...</p>}

            {!loading && error && (
                <p style={{ color: "#c0392b" }}>{error}</p>
            )}

            {!loading && !error && (
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
                        gap: "16px"
                    }}
                >
                    {products.map((product) => (
                        <ProductCard key={product._id} data={product} />
                    ))}
                </div>
            )}

        </main>
    );
}
