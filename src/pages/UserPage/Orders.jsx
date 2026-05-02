import { useEffect, useState } from "react";
import axios from "axios";

const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    getOrders();
  }, []);

  const getOrders = async () => {
    try {
      const user = JSON.parse(
        localStorage.getItem("user")
      );

      const res = await axios.get(
        `http://localhost:5000/orders/${user.email}`
      );

      setOrders(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>My Orders</h1>

      {orders.length === 0 ? (
        <h3>No orders placed yet</h3>
      ) : (
        orders.map((order) => (
          <div key={order._id} style={styles.card}>
            <h3>Total: ₹{order.totalAmount}</h3>
            <p>{order.items.length} items</p>
            <p>{order.userEmail}</p>
          </div>
        ))
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: "30px",
    minHeight: "100vh",
    backgroundColor: "#f8f5ff"
  },

  heading: {
    textAlign: "center",
    color: "#6A5ACD",
    marginBottom: "30px"
  },

  card: {
    backgroundColor: "white",
    padding: "20px",
    marginBottom: "20px",
    borderRadius: "15px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)"
  }
};

export default Orders;