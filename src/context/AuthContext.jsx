import { createContext, useContext, useEffect, useState } from "react";
import { registerUser, loginUser, getMe } from "../api/auth";
import { identifyUser } from "../analytics";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  // `checkingSession` = true selama kita memvalidasi token yang tersimpan
  // ke backend saat aplikasi pertama kali dimuat (refresh halaman, dsb).
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function restoreSession() {
      const storedToken = localStorage.getItem("token");
      const storedUser = localStorage.getItem("user");

      if (!storedToken) {
        if (isMounted) setCheckingSession(false);
        return;
      }

      // Tampilkan data lama dulu (biar tidak "flash" ke halaman login),
      // lalu validasi ke backend di belakang layar.
      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser));
        } catch {
          // storedUser rusak/tidak valid, abaikan saja
        }
      }

      try {
        const { user: freshUser } = await getMe();
        if (isMounted) setUser(freshUser);
      } catch {
        // Token tidak valid/kedaluwarsa -> interceptor di api/client.js
        // sudah membersihkan localStorage, kita tinggal reset state.
        if (isMounted) {
          setUser(null);
          setToken(null);
        }
      } finally {
        if (isMounted) setCheckingSession(false);
      }
    }

    restoreSession();

    return () => {
      isMounted = false;
    };
  }, []);

  function persistSession({ token: newToken, user: newUser }) {
    localStorage.setItem("token", newToken);
    localStorage.setItem("user", JSON.stringify(newUser));
    setToken(newToken);
    setUser(newUser);
    identifyUser(newUser);
  }

  async function login({ email, password }) {
    const data = await loginUser({ email, password });
    persistSession(data);
    return data.user;
  }

  async function register({ name, email, password }) {
    const data = await registerUser({ name, email, password });
    persistSession(data);
    return data.user;
  }

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
  }

  const value = {
    user,
    token,
    isAuthenticated: Boolean(token && user),
    checkingSession,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth harus dipakai di dalam <AuthProvider>");
  }
  return context;
}
