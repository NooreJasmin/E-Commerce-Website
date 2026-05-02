import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div style={styles.navbar}>
      <h2
        style={styles.logo}
        onClick={() => navigate("/product-page/view-product")}
      >
        Mobile Store
      </h2>

      <div style={styles.rightSection}>
        <button
          style={styles.navBtn}
          onClick={() => navigate("/product-page/cart")}
        >
          Cart
        </button>

        <button
          style={styles.navBtn}
          onClick={() => navigate("/product-page/orders")}
        >
          Orders
        </button>

        <span style={styles.user}>
          {user?.name || user?.email}
        </span>

        <button style={styles.logoutBtn} onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
};

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "18px 30px",
    backgroundColor: "#9370DB",
    color: "white",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
  },

  logo: {
    cursor: "pointer"
  },

  rightSection: {
    display: "flex",
    alignItems: "center",
    gap: "15px"
  },

  navBtn: {
    padding: "10px 18px",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold"
  },

  logoutBtn: {
    padding: "10px 18px",
    border: "none",
    borderRadius: "10px",
    backgroundColor: "#ff6b81",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold"
  },

  user: {
    fontWeight: "bold"
  }
};

export default Navbar;