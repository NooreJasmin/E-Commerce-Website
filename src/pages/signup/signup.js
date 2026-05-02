import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    address: "",
    password: ""
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const signupUser = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/auth/signup",
        formData
      );

      alert(res.data.message);

      if (res.data.success) {
        navigate("/login");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Create Account</h1>
        <p style={styles.subtitle}>Join Mobile Store</p>

        <input
          name="name"
          placeholder="Full Name"
          style={styles.input}
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email Address"
          style={styles.input}
          onChange={handleChange}
        />

        <input
          name="mobile"
          placeholder="Mobile Number"
          style={styles.input}
          onChange={handleChange}
        />

        <textarea
          name="address"
          placeholder="Delivery Address"
          style={styles.textarea}
          onChange={handleChange}
        />

        <div style={{ position: "relative" }}>
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Password"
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

        <button
          style={styles.button}
          onClick={signupUser}
        >
          Signup
        </button>

        <p
          style={styles.loginText}
          onClick={() => navigate("/login")}
        >
          Already have an account? Login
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
    fontFamily: "Arial, sans-serif",
    padding: "20px"
  },

  card: {
    backgroundColor: "white",
    padding: "40px",
    borderRadius: "20px",
    width: "400px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
    textAlign: "center"
  },

  title: {
    marginBottom: "10px",
    color: "#6A5ACD",
    fontSize: "30px"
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

  textarea: {
    width: "100%",
    minHeight: "90px",
    padding: "14px",
    marginBottom: "15px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    fontSize: "16px",
    outline: "none",
    resize: "none",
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

  loginText: {
    marginTop: "20px",
    fontSize: "14px",
    color: "#6A5ACD",
    cursor: "pointer"
  }
};

export default Signup;