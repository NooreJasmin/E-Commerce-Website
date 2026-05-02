import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    getDashboardData();
  }, []);

  const getDashboardData = async () => {
    try {
      const productRes = await axios.get(
        "http://localhost:5000/products"
      );

      const orderRes = await axios.get(
        "http://localhost:5000/all-orders"
      );

      setProducts(productRes.data);
      setOrders(orderRes.data);
    } catch (error) {
      console.log(error);
    }
  };

  const totalRevenue = orders.reduce(
    (sum, order) => sum + order.totalAmount,
    0
  );

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Admin Dashboard</h1>

      <div style={styles.statsGrid}>
        <div style={styles.statsCard}>
          <h2>Total Products</h2>
          <p>{products.length}</p>
        </div>

        <div style={styles.statsCard}>
          <h2>Total Orders</h2>
          <p>{orders.length}</p>
        </div>

        <div style={styles.statsCard}>
          <h2>Total Revenue</h2>
          <p>₹{totalRevenue}</p>
        </div>
      </div>

      <div style={styles.grid}>
        <button
          style={styles.card}
          onClick={() => navigate("/product-page/add-product")}
        >
          Add Product
        </button>

        <button
          style={styles.card}
          onClick={() => navigate("/product-page/view-product")}
        >
          Manage Products
        </button>

        <button
          style={styles.card}
          onClick={() => navigate("/orders")}
        >
          View Orders
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#f8f5ff",
    padding: "40px"
  },

  heading: {
    textAlign: "center",
    color: "#6A5ACD",
    marginBottom: "40px"
  },

  statsGrid: {
    display: "flex",
    justifyContent: "center",
    gap: "25px",
    flexWrap: "wrap",
    marginBottom: "50px"
  },

  statsCard: {
    backgroundColor: "white",
    padding: "25px",
    minWidth: "220px",
    borderRadius: "18px",
    textAlign: "center",
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)"
  },

  grid: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    flexWrap: "wrap"
  },

  card: {
    padding: "40px",
    minWidth: "220px",
    border: "none",
    borderRadius: "18px",
    backgroundColor: "#9370DB",
    color: "white",
    fontSize: "18px",
    fontWeight: "bold",
    cursor: "pointer",
    boxShadow: "0 8px 20px rgba(0,0,0,0.15)"
  }
};

export default AdminDashboard;