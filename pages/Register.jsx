import { useState } from "react";

import { useDispatch } from "react-redux";

import { registerUser } from "../features/auth/authSlice";

import { useNavigate } from "react-router-dom";

export default function Register() {

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    const res = await dispatch(
      registerUser(form)
    );

    // SUCCESS
    if (!res.error) {

      alert("Registration Successful ✅");

      navigate("/");
    }
  };

  return (

    <div style={styles.container}>

      <div style={styles.card}>

        <h1 style={styles.logo}>
          ✈️ Smart Trip
        </h1>

        <h2 style={styles.title}>
          Create Account
        </h2>

        <p style={styles.subtitle}>
          Register to manage your trips
        </p>

        <form
          onSubmit={handleSubmit}
          style={styles.form}
        >

          <input
            type="text"
            name="name"
            placeholder="Enter Full Name"
            value={form.name}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={form.email}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={form.password}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <button
            type="submit"
            style={styles.registerBtn}
          >
            Register
          </button>

        </form>

        <div style={styles.footer}>

          <p style={styles.footerText}>
            Already have an account?
          </p>

          <button
            style={styles.loginBtn}
            onClick={() => navigate("/")}
          >
            Login Here
          </button>

        </div>

      </div>

    </div>
  );
}

const styles = {

  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    padding: "20px",
  },

  card: {
    width: "380px",
    backgroundColor: "white",
    padding: "40px",
    borderRadius: "18px",
    boxShadow:
      "0 10px 25px rgba(0,0,0,0.15)",
    textAlign: "center",
  },

  logo: {
    marginBottom: "10px",
    color: "#007bff",
  },

  title: {
    marginBottom: "8px",
    color: "#222",
  },

  subtitle: {
    color: "#666",
    marginBottom: "30px",
    fontSize: "14px",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },

  input: {
    padding: "14px",
    borderRadius: "10px",
    border: "1px solid #ccc",
    fontSize: "15px",
    outline: "none",
  },

  registerBtn: {
    padding: "14px",
    border: "none",
    borderRadius: "10px",
    backgroundColor: "#007bff",
    color: "white",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s",
  },

  footer: {
    marginTop: "25px",
  },

  footerText: {
    marginBottom: "10px",
    color: "#555",
  },

  loginBtn: {
    padding: "12px",
    width: "100%",
    border: "none",
    borderRadius: "10px",
    backgroundColor: "#28a745",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "15px",
  },
};