const router = require("express").Router();
const Event = require("../models/Event");
const protect = require("../middleware/protect");

// Get events with filter
router.get("/", async (req, res) => {
  const { search, category, location } = req.query;
  let query = {};

  if (search) query.name = { $regex: search, $options: "i" };
  if (category) query.category = category;
  if (location) query.location = location;

  const events = await Event.find(query);
  res.json(events);
});

// Get single event
router.get("/:id", async (req, res) => {
  const event = await Event.findById(req.params.id);
  res.json(event);
});

module.exports = router;

// Create Event
router.post("/", protect, async (req, res) => {
  const {
    name,
    organizer,
    location,
    date,
    description,
    capacity,
    category
  } = req.body;

  const event = await Event.create({
    name,
    organizer,
    location,
    date,
    description,
    capacity,
    category
  });

  res.json(event);
});