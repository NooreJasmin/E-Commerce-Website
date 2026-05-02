import { useEffect, useState } from "react";
import axios from "axios";

const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    getOrders();
  }, []);

  const getOrders = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      const res = await axios.get(
        `http://localhost:5000/orders/${user.email}`
      );

      setOrders(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Orders</h1>

      {orders.map((order) => (
        <div
          key={order._id}
          style={{
            padding: "20px",
            marginBottom: "20px",
            background: "#f8f5ff",
            borderRadius: "12px"
          }}
        >
          <h3>Total: ₹{order.totalAmount}</h3>
          <p>Email: {order.userEmail}</p>
        </div>
      ))}
    </div>
  );
};

export default Orders;