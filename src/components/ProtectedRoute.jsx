import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Bungkus route yang butuh login, mis:
// <Route path="/cart" element={<ProtectedRoute><CartPage /></ProtectedRoute>} />
export default function ProtectedRoute({ children }) {
  const { isAuthenticated, checkingSession } = useAuth();
  const location = useLocation();

  if (checkingSession) {
    // Masih memvalidasi token tersimpan ke backend, hindari "kedip" ke
    // halaman login sebelum kita yakin statusnya.
    return (
      <main style={{ padding: "24px" }}>
        <p>Memeriksa sesi login...</p>
      </main>
    );
  }

  if (!isAuthenticated) {
    // Simpan halaman tujuan supaya setelah login bisa diarahkan kembali
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
}
