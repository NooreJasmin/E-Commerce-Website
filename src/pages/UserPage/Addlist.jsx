import { useState, useEffect } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";

const AddList = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const editData = location.state;

  const [formData, setFormData] = useState({
    name: "",
    mobileModel: "",
    price: "",
    img: ""
  });

  useEffect(() => {
    if (editData) {
      setFormData({
        name: editData.name,
        mobileModel: editData.mobileModel,
        price: editData.price,
        img: editData.img
      });
    }
  }, [editData]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const submitProduct = async () => {
    try {
      if (editData) {
        await axios.put(
          `http://localhost:5000/products/${editData._id}`,
          formData
        );
        alert("Product Updated");
      } else {
        await axios.post(
          "http://localhost:5000/products",
          formData
        );
        alert("Product Added");
      }

      navigate("/product-page/view-product");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>{editData ? "Edit Product" : "Add Product"}</h2>

        <input
          name="name"
          placeholder="Product Name"
          value={formData.name}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          name="mobileModel"
          placeholder="Model"
          value={formData.mobileModel}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          name="img"
          placeholder="Image URL"
          value={formData.img}
          onChange={handleChange}
          style={styles.input}
        />

        <button onClick={submitProduct} style={styles.button}>
          {editData ? "Update Product" : "Add Product"}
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
    background: "#f8f4ff"
  },
  card: {
    width: "400px",
    background: "white",
    padding: "30px",
    borderRadius: "20px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
  },
  input: {
    width: "100%",
    padding: "14px",
    marginBottom: "15px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    boxSizing: "border-box"
  },
  button: {
    width: "100%",
    padding: "14px",
    background: "#9370DB",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold"
  }
};

export default AddList;