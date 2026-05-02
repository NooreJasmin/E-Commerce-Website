import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useOutletContext } from "react-router-dom";

const ListData = () => {
    const navigate = useNavigate();
    const [itemList, setItemList] = useState([]);
    const [filterText] = useOutletContext();

    useEffect(() => {
        getProducts();
    },
    []
);

const getProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/products");
      setItemList(res.data);
    } catch (error) {
      console.log(error);
    }
};

const addToCart = async (item) => {
    try {
        await axios.post("http://localhost:5000/cart", {
        productId: item._id,
        name: item.name,
        mobileModel: item.mobileModel,
        img: item.img,
        price: item.price
        });

        navigate("/product-page/cart");
    } catch (error) {
        console.log(error);
    }
};

const editProduct = (product) => {
    navigate("/product-page/add-product", {
        state: product
    });
};

const deleteProduct = async (id) => {
    try {
        await axios.delete(`http://localhost:5000/products/${id}`);
        getProducts();
    }
    catch (error) {
        console.log(error);
    }
};

  return (
    <div style={styles.container}>
      {itemList
        ?.filter(
          (item) =>
            item.name.toLowerCase().includes(filterText.toLowerCase()) ||
            item.mobileModel.toLowerCase().includes(filterText.toLowerCase())
        )
        .map((item) => (
          <div key={item._id} style={styles.card}>
            <img src={item.img} alt={item.name} style={styles.image} />

            <h2>{item.name}</h2>
            <p>{item.mobileModel}</p>
            <h3>₹{item.price}</h3>

            <button
                style={styles.button}
                onClick={() => addToCart(item)}
            >
                Add To Cart
            </button>
            
            <button
                style={styles.editButton}
                onClick={() => editProduct(item)}
            >
                Edit Product
            </button>

            <button
                style={styles.deleteButton}
                onClick={() => deleteProduct(item._id)}
            >
                Delete Product
            </button>

          </div>
        ))}
    </div>
  );
};

const styles = {
    container: {
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "25px",
        padding: "30px",
        backgroundColor: "#f8f5ff",
        minHeight: "100vh"
    },

    card: {
        width: "250px",
        backgroundColor: "white",
        borderRadius: "18px",
        padding: "20px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
        textAlign: "center"
    },

    image: {
        width: "180px",
        height: "180px",
        objectFit: "cover",
        borderRadius: "12px"
    },

    button: {
        marginTop: "10px",
        width: "100%",
        padding: "12px",
        backgroundColor: "#9370DB",
        color: "white",
        border: "none",
        borderRadius: "10px",
        cursor: "pointer",
        fontWeight: "bold"
    },
    editButton: {
        marginTop: "10px",
        width: "100%",
        padding: "12px",
        backgroundColor: "#7c5cff",
        color: "white",
        border: "none",
        borderRadius: "10px",
        cursor: "pointer",
        fontWeight: "bold"
    },
    deleteButton: {
        marginTop: "10px",
        width: "100%",
        padding: "12px",
        backgroundColor: "#ff4d6d",
        color: "white",
        border: "none",
        borderRadius: "10px",
        cursor: "pointer",
        fontWeight: "bold"
    }
};

export default ListData;