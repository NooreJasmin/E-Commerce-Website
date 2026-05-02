import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const loginUser = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/auth/login",
        formData
      );

      alert(res.data.message);

      if (res.data.success) {
        localStorage.setItem(
          "user",
          JSON.stringify(res.data.user)
        );

        navigate("/product-page/view-product");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Mobile Store</h1>
        <p style={styles.subtitle}>Noore's World</p>

        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          style={styles.input}
          onChange={handleChange}
        />

        <div style={{ position: "relative" }}>
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Enter your password"
            style={styles.input}
            onChange={handleChange}
          />

          <span
            onClick={() => setShowPassword(!showPassword)}
            style={styles.eye}
          >
            {showPassword ? "Hide" : "Show"}
          </span>
        </div>

        <button style={styles.button} onClick={loginUser}>
          Login
        </button>

        <button
          style={styles.button}
          onClick={() => navigate("/admin")}
        >
          Admin Login
        </button>

        <p
          style={styles.signupText}
          onClick={() => navigate("/signup")}
        >
          Don't have an account? Sign Up
        </p>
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
    background:
      "linear-gradient(135deg, #E6E6FA, #D8BFD8, #C8A2C8)",
    fontFamily: "Arial, sans-serif"
  },

  card: {
    backgroundColor: "white",
    padding: "40px",
    borderRadius: "20px",
    width: "350px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
    textAlign: "center"
  },

  title: {
    marginBottom: "10px",
    color: "#6A5ACD",
    fontSize: "32px"
  },

  subtitle: {
    color: "#777",
    marginBottom: "25px"
  },

  input: {
    width: "100%",
    padding: "14px",
    marginBottom: "15px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    fontSize: "16px",
    outline: "none",
    boxSizing: "border-box"
  },

  eye: {
    position: "absolute",
    right: "15px",
    top: "15px",
    cursor: "pointer",
    color: "#6A5ACD",
    fontSize: "14px",
    fontWeight: "bold"
  },

  button: {
    width: "100%",
    padding: "14px",
    backgroundColor: "#9370DB",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "10px"
  },

  signupText: {
    marginTop: "20px",
    fontSize: "14px",
    color: "#6A5ACD",
    cursor: "pointer"
  }
};

export default Login;