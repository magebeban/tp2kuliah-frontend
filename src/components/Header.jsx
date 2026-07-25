import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const liStyle = { listStyleType: "none" }

function Header() {
    const { user, isAuthenticated, logout } = useAuth();
    const { totalItems } = useCart();
    const navigate = useNavigate();

    function handleLogout() {
        logout();
        navigate("/");
    }

    return (
        <header style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "24px",
        marginBottom: "16px",
        borderBottom: "1px solid #ddd"
      }}>
        <p style={{ margin: 0 }}>Online Shop</p>
        <ul style={{ display: "flex", gap: "16px", alignItems: "center", margin: 0, padding: 0 }}>
          <li style={liStyle}><Link to='/'>Home</Link></li>
          <li style={liStyle}><Link to='/products'>Products</Link></li>
          <li style={liStyle}>
            <Link to='/cart'>Cart{totalItems > 0 ? ` (${totalItems})` : ""}</Link>
          </li>

          {isAuthenticated ? (
            <>
              <li style={{ ...liStyle, color: "#666" }}>Hai, {user.name}</li>
              <li style={liStyle}>
                <button
                  onClick={handleLogout}
                  style={{
                    border: "1px solid #1c1c1c",
                    background: "transparent",
                    borderRadius: "8px",
                    padding: "6px 12px",
                    cursor: "pointer",
                  }}
                >
                  Keluar
                </button>
              </li>
            </>
          ) : (
            <>
              <li style={liStyle}><Link to='/login'>Masuk</Link></li>
              <li style={liStyle}>
                <Link
                  to='/register'
                  style={{
                    background: "#1c1c1c",
                    color: "#fff",
                    borderRadius: "8px",
                    padding: "6px 12px",
                  }}
                >
                  Daftar
                </Link>
              </li>
            </>
          )}
        </ul>
      </header>
    );
}

export default Header;
