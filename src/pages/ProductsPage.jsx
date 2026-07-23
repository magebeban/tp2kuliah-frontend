import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../api/products";

export default function ProductsPage() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let isMounted = true;

        async function fetchProducts() {
            try {
                setLoading(true);
                setError(null);
                const data = await getProducts();
                if (isMounted) setProducts(data);
            } catch (err) {
                if (isMounted) {
                    setError("Gagal memuat produk dari server. Pastikan backend sedang berjalan.");
                }
            } finally {
                if (isMounted) setLoading(false);
            }
        }

        fetchProducts();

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
                Products
            </h1>

            {loading && <p>Memuat produk...</p>}

            {!loading && error && (
                <p style={{ color: "#c0392b" }}>{error}</p>
            )}

            {!loading && !error && products.length === 0 && (
                <p>Belum ada produk tersedia.</p>
            )}

            {!loading && !error && products.length > 0 && (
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
