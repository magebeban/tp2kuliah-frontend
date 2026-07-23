import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function RegisterPage() {
    const { register } = useAuth();
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();
        setError(null);

        if (password.length < 6) {
            setError("Password minimal 6 karakter.");
            return;
        }

        if (password !== confirmPassword) {
            setError("Konfirmasi password tidak sama.");
            return;
        }

        setSubmitting(true);

        try {
            await register({ name, email, password });
            navigate("/", { replace: true });
        } catch (err) {
            setError(
                err.response?.data?.message || "Gagal mendaftar. Silakan coba lagi."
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
                <h1 style={{ marginBottom: "8px" }}>Daftar</h1>
                <p style={{ color: "#666", marginBottom: "24px" }}>
                    Buat akun untuk mulai berbelanja di Online Shop.
                </p>

                <form
                    onSubmit={handleSubmit}
                    style={{ display: "flex", flexDirection: "column", gap: "12px" }}
                >
                    <label style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                        Nama Lengkap
                        <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Nama Anda"
                            style={inputStyle}
                        />
                    </label>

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

                    <label style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                        Konfirmasi Password
                        <input
                            type="password"
                            required
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="Ulangi password"
                            style={inputStyle}
                        />
                    </label>

                    {error && <p style={{ color: "#c0392b", margin: 0 }}>{error}</p>}

                    <button type="submit" disabled={submitting} style={buttonStyle}>
                        {submitting ? "Memproses..." : "Daftar"}
                    </button>
                </form>

                <p style={{ marginTop: "16px", color: "#666" }}>
                    Sudah punya akun? <Link to="/login">Masuk di sini</Link>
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
