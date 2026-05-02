import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";

const CartList = () => {
  const navigate = useNavigate();
  const [itemList, setItemList] = useState([]);
  const [filterText] = useOutletContext();

  useEffect(() => {
    getCartProducts();
  }, []);

  const getCartProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/cart");
      setItemList(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const increaseQty = async (item) => {
    await axios.post("http://localhost:5000/cart", {
      productId: item.productId,
      name: item.name,
      mobileModel: item.mobileModel,
      img: item.img,
      price: item.price
    });

    getCartProducts();
  };

  const decreaseQty = async (item) => {
    if (item.quantity === 1) {
      await axios.delete(`http://localhost:5000/cart/${item._id}`);
    } else {
      await axios.put(`http://localhost:5000/cart/${item._id}`, {
        quantity: item.quantity - 1
      });
    }

    getCartProducts();
  };

  const removeFromCart = async (item) => {
    await axios.delete(`http://localhost:5000/cart/${item._id}`);
    getCartProducts();
  };

  const placeOrder = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      const totalAmount = itemList.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );

      await axios.post("http://localhost:5000/orders", {
        userEmail: user.email,
        items: itemList,
        totalAmount
      });

      alert("Order placed successfully 🎉");
      getCartProducts();
    } catch (error) {
      console.log(error);
    }
  };

  const filteredItems = itemList.filter(
    (item) =>
      item.name.toLowerCase().includes(filterText.toLowerCase()) ||
      item.mobileModel.toLowerCase().includes(filterText.toLowerCase())
  );

  const totalPrice = filteredItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>My Cart 🛒</h1>

      {filteredItems.length === 0 ? (
        <h2>Your cart is empty</h2>
      ) : (
        <>
          <div style={styles.grid}>
            {filteredItems.map((item) => (
              <div key={item._id} style={styles.card}>
                <img src={item.img} alt={item.name} style={styles.image} />

                <h2>{item.name}</h2>
                <p>{item.mobileModel}</p>
                <h3>₹{item.price}</h3>

                <div style={styles.qtyBox}>
                  <button
                    style={styles.qtyBtn}
                    onClick={() => decreaseQty(item)}
                  >
                    -
                  </button>

                  <span style={{ fontWeight: "bold" }}>
                    {item.quantity}
                  </span>

                  <button
                    style={styles.qtyBtn}
                    onClick={() => increaseQty(item)}
                  >
                    +
                  </button>
                </div>

                <p style={styles.subtotal}>
                  Subtotal: ₹{item.price * item.quantity}
                </p>

                <button
                  style={styles.removeBtn}
                  onClick={() => removeFromCart(item)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div style={styles.totalBox}>
            <h2>Total: ₹{totalPrice}</h2>

            <button style={styles.checkoutBtn} onClick={() => navigate("/product-page/checkout")}>
              Checkout All
            </button>
          </div>
        </>
      )}
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    padding: "30px",
    backgroundColor: "#f8f5ff"
  },

  heading: {
    textAlign: "center",
    color: "#6A5ACD",
    marginBottom: "30px"
  },

  grid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "25px",
    justifyContent: "center"
  },

  card: {
    width: "260px",
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "18px",
    textAlign: "center",
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)"
  },

  image: {
    width: "180px",
    height: "180px",
    objectFit: "cover",
    borderRadius: "12px"
  },

  qtyBox: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "15px",
    marginTop: "15px"
  },

  qtyBtn: {
    width: "35px",
    height: "35px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#9370DB",
    color: "white",
    fontSize: "20px",
    cursor: "pointer"
  },

  subtotal: {
    marginTop: "15px",
    fontWeight: "bold"
  },

  removeBtn: {
    width: "100%",
    padding: "12px",
    marginTop: "15px",
    backgroundColor: "#ff6b81",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer"
  },

  totalBox: {
    marginTop: "40px",
    padding: "25px",
    textAlign: "center",
    backgroundColor: "white",
    borderRadius: "16px",
    maxWidth: "350px",
    marginInline: "auto",
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)"
  },

  checkoutBtn: {
    width: "100%",
    padding: "14px",
    marginTop: "15px",
    backgroundColor: "#9370DB",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontWeight: "bold",
    cursor: "pointer"
  }
};

export default CartList;