const router = require("express").Router();
const protect = require("../middleware/protect");
const Registration = require("../models/Registration");
const Event = require("../models/Event");

router.post("/:eventId", protect, async (req, res) => {
  const existing = await Registration.findOne({
    user: req.user._id,
    event: req.params.eventId
  });

  if (existing)
    return res.status(400).json({ message: "Already registered" });

  const event = await Event.findById(req.params.eventId);

  if (event.registeredCount >= event.capacity)
    return res.status(400).json({ message: "Event full" });

  await Registration.create({
    user: req.user._id,
    event: event._id
  });

  event.registeredCount += 1;
  await event.save();

  res.json({ message: "Registered successfully" });
});

router.get("/my", protect, async (req, res) => {
  const registrations = await Registration.find({
    user: req.user._id
  }).populate("event");

  res.json(registrations);
});

module.exports = router;
