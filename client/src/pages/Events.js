import { useEffect, useState } from "react";
import axios from "axios";
import EventCard from "../components/EventCard";

const API = "https://eventmanagement-cnil.onrender.com/api";

function Events() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await axios.get(
          `${API}/events?search=${search}`
        );
        setEvents(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchEvents();
  }, [search]); 

  return (
    <div>
      <h2 className="mb-4">All Events</h2>

      {/* Search Bar */}
      <div className="mb-4">
        <input
          type="text"
          className="form-control"
          placeholder="Search events..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

    
      {events.length === 0 ? (
        <p>No events found</p>
      ) : (
        events.map((event) => (
          <EventCard key={event._id} event={event} />
        ))
      )}
    </div>
  );
}

export default Events;
