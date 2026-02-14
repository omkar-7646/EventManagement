import { Link } from "react-router-dom";

function EventCard({ event }) {
  return (
    <div className="card mb-3 shadow-sm">
      <div className="card-body">
        <h5 className="card-title">{event.name}</h5>
        <p>{event.location} | {new Date(event.date).toDateString()}</p>
        <p>{event.description}</p>
        <Link to={`/event/${event._id}`} className="btn btn-primary">
          View Details
        </Link>
      </div>
    </div>
  );
}

export default EventCard;
