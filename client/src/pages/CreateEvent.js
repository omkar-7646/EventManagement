import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API = "https://eventmanagement-cnil.onrender.com/api";

function CreateEvent() {
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    try {
      await axios.post(`${API}/events`, form, {
        headers: { Authorization: `Bearer ${token}` }
      });

      alert("Event Created!");
      navigate("/");
    } catch (err) {
      alert("Error creating event");
    }
  };

  return (
    <div className="col-md-6 mx-auto">
      <h2>Create Event</h2>

      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-3"
          placeholder="Event Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          className="form-control mb-3"
          placeholder="Organizer"
          onChange={(e) => setForm({ ...form, organizer: e.target.value })}
        />

        <input
          className="form-control mb-3"
          placeholder="Location"
          onChange={(e) => setForm({ ...form, location: e.target.value })}
        />

        <input
          type="date"
          className="form-control mb-3"
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />

        <input
          type="number"
          className="form-control mb-3"
          placeholder="Capacity"
          onChange={(e) => setForm({ ...form, capacity: e.target.value })}
        />

        <input
          className="form-control mb-3"
          placeholder="Category"
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />

        <textarea
          className="form-control mb-3"
          placeholder="Description"
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <button className="btn btn-success w-100">
          Create Event
        </button>
      </form>
    </div>
  );
}

export default CreateEvent;
