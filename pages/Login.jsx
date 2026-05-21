import { useState } from "react";

import { useDispatch } from "react-redux";

import { loginUser } from "../features/auth/authSlice";

import { useNavigate } from "react-router-dom";

export default function Login() {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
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

    const res = await dispatch(loginUser(form));

    if (res.payload?.token) {

      // save token
      localStorage.setItem(
        "token",
        res.payload.token
      );

      // save name or fallback email
      localStorage.setItem(
        "userName",
        res.payload.name ||
        form.email.split("@")[0]
      );

      navigate("/dashboard");
    }
  };

  return (
    <div style={styles.container}>

      <div style={styles.card}>

        {/* HEADER */}
        <h1 style={styles.logo}>
          ✈️ Smart Trip
        </h1>

        <p style={styles.subtitle}>
          Login to continue your journey
        </p>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          style={styles.form}
        >

          <input
            name="email"
            type="email"
            placeholder="Enter Email"
            value={form.email}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            name="password"
            type="password"
            placeholder="Enter Password"
            value={form.password}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <button
            type="submit"
            style={styles.loginBtn}
          >
            Login
          </button>

        </form>

        {/* REGISTER */}
        <div style={styles.footer}>

          <p style={styles.text}>
            Don’t have an account?
          </p>

          <button
            onClick={() =>
              navigate("/register")
            }
            style={styles.registerBtn}
          >
            Create Account
          </button>

        </div>

      </div>

    </div>
  );
}

const styles = {

  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "linear-gradient(135deg, #667eea, #764ba2)",
    fontFamily: "Arial",
  },

  card: {
    width: "350px",
    background: "white",
    padding: "35px",
    borderRadius: "16px",
    boxShadow:
      "0 10px 30px rgba(0,0,0,0.2)",
    textAlign: "center",
  },

  logo: {
    marginBottom: "10px",
    color: "#4f46e5",
  },

  subtitle: {
    marginBottom: "25px",
    color: "#666",
    fontSize: "14px",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  input: {
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    outline: "none",
    fontSize: "14px",
  },

  loginBtn: {
    padding: "12px",
    background: "#4f46e5",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  footer: {
    marginTop: "20px",
  },

  text: {
    fontSize: "13px",
    color: "#555",
  },

  registerBtn: {
    marginTop: "10px",
    width: "100%",
    padding: "10px",
    background: "#22c55e",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};