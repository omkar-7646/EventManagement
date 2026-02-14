import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const API = "https://eventmanagement-cnil.onrender.com/api";

function EventDetails() {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [event, setEvent] = useState(null);

  useEffect(() => {
    axios.get(`${API}/events/${id}`)
      .then(res => setEvent(res.data));
  }, [id]);

  const register = async () => {
    const token = localStorage.getItem("token");
    await axios.post(`${API}/registrations/${id}`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    });
    alert("Registered!");
  };

  if (!event) return <p>Loading...</p>;

  return (
    <div>
      <h2>{event.name}</h2>
      <p>{event.description}</p>

      {user ? (
        event.registeredCount < event.capacity ? (
          <button className="btn btn-primary" onClick={register}>
            Register
          </button>
        ) : (
          <p className="text-danger">Event Full</p>
        )
      ) : (
        <p>Please login to register</p>
      )}
    </div>
  );
}

export default EventDetails;
