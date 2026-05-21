import { useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import {
  fetchTrips,
  addTrip,
  deleteTrip,
  updateTrip,
} from "../features/trip/tripSlice";

export default function Dashboard() {

  const dispatch = useDispatch();

  const trips = useSelector(
    (state) => state.trip.trips
  );

  // 👇 USER NAME (NOT EMAIL)
  const userName =
    localStorage.getItem("userName");

  const [editingId, setEditingId] =
    useState(null);

  const [form, setForm] = useState({
    destination: "",
    days: "",
    budget: "",
  });

  useEffect(() => {
    dispatch(fetchTrips());
  }, [dispatch]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleEdit = (trip) => {
    setEditingId(trip.id);

    setForm({
      destination: trip.destination,
      days: trip.days,
      budget: trip.budget,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const tripData = {
      destination: form.destination,
      days: Number(form.days),
      budget: Number(form.budget),
    };

    if (editingId) {
      dispatch(
        updateTrip({
          id: editingId,
          updatedTrip: tripData,
        })
      );
      setEditingId(null);
    } else {
      dispatch(addTrip(tripData));
    }

    setForm({
      destination: "",
      days: "",
      budget: "",
    });
  };

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div style={styles.container}>

      {/* HEADER */}
      <div style={styles.header}>

        <div>
          <h1 style={styles.title}>
            ✈️ Smart Trip Dashboard
          </h1>

          <p style={styles.subtitle}>
            Plan your trips easily
          </p>
        </div>

        <div style={styles.userBox}>

          {/* 👇 NAME SHOW */}
          <span style={styles.userText}>
            👋 Hi, {userName}
          </span>

          <button
            onClick={handleLogout}
            style={styles.logoutBtn}
          >
            Logout
          </button>

        </div>

      </div>

      {/* FORM */}
      <div style={styles.formCard}>

        <h3>
          {editingId
            ? "Update Trip"
            : "Add New Trip"}
        </h3>

        <form
          onSubmit={handleSubmit}
          style={styles.form}
        >

          <input
            name="destination"
            placeholder="Destination"
            value={form.destination}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            name="days"
            type="number"
            placeholder="Days"
            value={form.days}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            name="budget"
            type="number"
            placeholder="Budget"
            value={form.budget}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <button style={styles.primaryBtn}>
            {editingId
              ? "Update Trip"
              : "Add Trip"}
          </button>

        </form>

      </div>

      {/* TRIPS */}
      <div style={styles.grid}>

        {trips.map((trip) => (

          <div
            key={trip.id}
            style={styles.card}
          >

            <h3>
              {trip.destination}
            </h3>

            <p>📅 {trip.days} Days</p>

            <p>💰 ₹{trip.budget}</p>

            <div style={styles.actions}>

              <button
                onClick={() =>
                  handleEdit(trip)
                }
                style={styles.editBtn}
              >
                Edit
              </button>

              <button
                onClick={() =>
                  dispatch(
                    deleteTrip(trip.id)
                  )
                }
                style={styles.deleteBtn}
              >
                Delete
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

const styles = {

  container: {
    padding: "20px",
    fontFamily: "Arial",
    background:
      "linear-gradient(135deg, #e0eafc, #cfdef3)",
    minHeight: "100vh",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "25px",
  },

  title: {
    margin: 0,
  },

  subtitle: {
    margin: 0,
    color: "#555",
  },

  userBox: {
    background: "white",
    padding: "10px 15px",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },

  userText: {
    fontWeight: "bold",
  },

  logoutBtn: {
    background: "black",
    color: "white",
    border: "none",
    padding: "6px 10px",
    borderRadius: "6px",
    cursor: "pointer",
  },

  formCard: {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    marginBottom: "20px",
  },

  form: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
  },

  input: {
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "8px",
  },

  primaryBtn: {
    padding: "10px 15px",
    background: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "15px",
  },

  card: {
    background: "white",
    padding: "15px",
    borderRadius: "12px",
    boxShadow:
      "0 3px 10px rgba(0,0,0,0.1)",
  },

  actions: {
    display: "flex",
    gap: "10px",
    marginTop: "10px",
  },

  editBtn: {
    flex: 1,
    background: "orange",
    color: "white",
    border: "none",
    padding: "6px",
    borderRadius: "6px",
    cursor: "pointer",
  },

  deleteBtn: {
    flex: 1,
    background: "red",
    color: "white",
    border: "none",
    padding: "6px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};