import { useEffect, useState } from "react";
import axios from "axios";

const API = "https://eventmanagement-cnil.onrender.com/api";

function Dashboard() {
  const [upcoming, setUpcoming] = useState([]);
  const [past, setPast] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRegistrations = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          `${API}/registrations/my`,
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );

        const today = new Date();

        const upcomingEvents = [];
        const pastEvents = [];

        res.data.forEach((registration) => {
          const event = registration.event;
          const eventDate = new Date(event.date);

          if (eventDate > today) {
            upcomingEvents.push(event);
          } else {
            pastEvents.push(event);
          }
        });

        // Sort upcoming by nearest date
        upcomingEvents.sort(
          (a, b) => new Date(a.date) - new Date(b.date)
        );

        // Sort past by latest first
        pastEvents.sort(
          (a, b) => new Date(b.date) - new Date(a.date)
        );

        setUpcoming(upcomingEvents);
        setPast(pastEvents);
        setLoading(false);

      } catch (err) {
        console.log(err);
        setLoading(false);
      }
    };

    fetchRegistrations();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h2 className="mb-4">My Dashboard</h2>

      {/* Upcoming Events */}
      <div className="mb-5">
        <h4 className="text-success">Upcoming Events</h4>

        {upcoming.length === 0 ? (
          <p>No upcoming events</p>
        ) : (
          upcoming.map((event) => (
            <div key={event._id} className="card mb-2 shadow-sm">
              <div className="card-body">
                <h5>{event.name}</h5>
                <p>{event.location}</p>
                <p>{new Date(event.date).toDateString()}</p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Past Events */}
      <div>
        <h4 className="text-danger">Past Events</h4>

        {past.length === 0 ? (
          <p>No past events</p>
        ) : (
          past.map((event) => (
            <div key={event._id} className="card mb-2 shadow-sm">
              <div className="card-body">
                <h5>{event.name}</h5>
                <p>{event.location}</p>
                <p>{new Date(event.date).toDateString()}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Dashboard;
