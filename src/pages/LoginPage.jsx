import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    // Kalau tadi diarahkan ke /login karena buka route terproteksi,
    // balikkan ke halaman itu setelah login berhasil.
    const redirectTo = location.state?.from?.pathname || "/";

    async function handleSubmit(e) {
        e.preventDefault();
        setError(null);
        setSubmitting(true);

        try {
            await login({ email, password });
            navigate(redirectTo, { replace: true });
        } catch (err) {
            setError(
                err.response?.data?.message || "Gagal login. Periksa email dan password Anda."
            );
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <main
            style={{
                minHeight: "80dvh",
                paddingInline: "24px",
                paddingBottom: "24px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "16px",
            }}
        >
            <div style={{ width: "100%", maxWidth: "380px", marginTop: "32px" }}>
                <h1 style={{ marginBottom: "8px" }}>Masuk</h1>
                <p style={{ color: "#666", marginBottom: "24px" }}>
                    Masuk untuk melanjutkan ke checkout dan keranjang belanja Anda.
                </p>

                <form
                    onSubmit={handleSubmit}
                    style={{ display: "flex", flexDirection: "column", gap: "12px" }}
                >
                    <label style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                        Email
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="nama@email.com"
                            style={inputStyle}
                        />
                    </label>

                    <label style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                        Password
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Minimal 6 karakter"
                            style={inputStyle}
                        />
                    </label>

                    {error && <p style={{ color: "#c0392b", margin: 0 }}>{error}</p>}

                    <button type="submit" disabled={submitting} style={buttonStyle}>
                        {submitting ? "Memproses..." : "Masuk"}
                    </button>
                </form>

                <p style={{ marginTop: "16px", color: "#666" }}>
                    Belum punya akun? <Link to="/register">Daftar di sini</Link>
                </p>
            </div>
        </main>
    );
}

const inputStyle = {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    fontSize: "16px",
};

const buttonStyle = {
    borderRadius: "12px",
    paddingBlock: "12px",
    fontSize: "16px",
    background: "#1c1c1c",
    color: "#fff",
    border: "none",
    cursor: "pointer",
    marginTop: "8px",
};
