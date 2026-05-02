import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const [cartItems, setCartItems] = useState([]);
  const [address, setAddress] = useState("");
  const [useSavedAddress, setUseSavedAddress] = useState(true);

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    getCartItems();

    if (user?.address) {
      setAddress(user.address);
    }
  }, []);

  const getCartItems = async () => {
    try {
      const res = await axios.get("http://localhost:5000/cart");
      setCartItems(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleAddressOption = () => {
    if (useSavedAddress) {
      setUseSavedAddress(false);
      setAddress("");
    } else {
      setUseSavedAddress(true);
      setAddress(user?.address || "");
    }
  };

  const placeOrder = async () => {
    try {
      const totalAmount = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );

      await axios.post("http://localhost:5000/orders", {
        userEmail: user.email,
        items: cartItems,
        totalAmount,
        address
      });

      alert("Order placed successfully 🎉");
      navigate("/product-page/orders");
    } catch (error) {
      console.log(error);
    }
  };

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.heading}>Checkout</h1>

        <div style={styles.section}>
          <h3>Customer Details</h3>
          <p><strong>Name:</strong> {user?.name}</p>
          <p><strong>Email:</strong> {user?.email}</p>
          <p><strong>Mobile:</strong> {user?.mobile}</p>
        </div>

        <div style={styles.section}>
          <h3>Delivery Address</h3>

          <label style={styles.checkboxBox}>
            <input
              type="checkbox"
              checked={useSavedAddress}
              onChange={handleAddressOption}
            />
            Deliver to my saved address
          </label>

          <textarea
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            style={styles.textarea}
            disabled={useSavedAddress}
            placeholder="Enter delivery address"
          />
        </div>

        <div style={styles.section}>
          <h3>Order Summary</h3>

          {cartItems.map((item) => (
            <div key={item._id} style={styles.itemBox}>
              <img
                src={item.img}
                alt={item.name}
                style={styles.image}
              />

              <div>
                <h4>{item.name}</h4>
                <p>{item.mobileModel}</p>
                <p>Qty: {item.quantity}</p>
                <p>
                  ₹{item.price} × {item.quantity} = ₹
                  {item.price * item.quantity}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div style={styles.totalBox}>
          <h2>Total: ₹{totalPrice}</h2>
        </div>

        <button style={styles.button} onClick={placeOrder}>
          Confirm Order
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8f5ff",
    padding: "30px"
  },

  card: {
    width: "700px",
    backgroundColor: "white",
    borderRadius: "20px",
    padding: "35px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)"
  },

  heading: {
    textAlign: "center",
    color: "#6A5ACD",
    marginBottom: "25px"
  },

  section: {
    marginBottom: "25px"
  },

  checkboxBox: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "15px"
  },

  textarea: {
    width: "100%",
    minHeight: "100px",
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    resize: "none"
  },

  itemBox: {
    display: "flex",
    gap: "20px",
    alignItems: "center",
    marginBottom: "20px",
    padding: "15px",
    backgroundColor: "#faf9ff",
    borderRadius: "15px"
  },

  image: {
    width: "100px",
    height: "100px",
    objectFit: "cover",
    borderRadius: "12px"
  },

  totalBox: {
    textAlign: "center",
    marginTop: "20px"
  },

  button: {
    width: "100%",
    padding: "15px",
    backgroundColor: "#9370DB",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "20px"
  }
};

export default Checkout;