import { useAuth } from "../context/AuthContext";

export default function CartPage() {
    const { user } = useAuth();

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

        </main>
    )
}