const Event = require('../models/Event');
const EventLog = require('../models/EventLog');
const Profile = require('../models/Profile');

const getEvents = async (req, res) => {
  try {
    const filter = req.query.profileId ? { profiles: req.query.profileId } : {};
    const events = await Event.find(filter).populate('profiles', 'name timezone').sort({ createdAt: -1 });
    res.json(events);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createEvent = async (req, res) => {
  try {
    const { profiles, timezone, startDate, endDate } = req.body;
    if (!profiles || profiles.length === 0) return res.status(400).json({ message: 'At least one profile is required' });
    if (!timezone) return res.status(400).json({ message: 'Timezone is required' });
    if (!startDate || !endDate) return res.status(400).json({ message: 'Start and end date/time are required' });

    const start = new Date(startDate);
    const end = new Date(endDate);
    if (isNaN(start.getTime()) || isNaN(end.getTime())) return res.status(400).json({ message: 'Invalid date format' });
    if (end <= start) return res.status(400).json({ message: 'End date/time must be after start date/time' });

    const event = new Event({ profiles, timezone, startDate: start, endDate: end });
    await event.save();
    await event.populate('profiles', 'name timezone');
    res.status(201).json(event);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateEvent = async (req, res) => {
  try {
    const { profiles, timezone, startDate, endDate } = req.body;
    const event = await Event.findById(req.params.id).populate('profiles', 'name');
    if (!event) return res.status(404).json({ message: 'Event not found' });

    const logs = [];
    const now = new Date();

    if (profiles && profiles.length > 0) {
      const oldIds = event.profiles.map(p => p._id.toString()).sort().join(',');
      if (oldIds !== [...profiles].sort().join(',')) {
        const newProfiles = await Profile.find({ _id: { $in: profiles } }).select('name');
        logs.push({ eventId: req.params.id, message: `Profiles changed to: ${newProfiles.map(p => p.name).join(', ')}`, timestamp: now });
        event.profiles = profiles;
      }
    }

    if (timezone && timezone !== event.timezone) {
      logs.push({ eventId: req.params.id, message: `Timezone changed to: ${timezone}`, timestamp: now });
      event.timezone = timezone;
    }

    if (startDate) {
      const newStart = new Date(startDate);
      if (Math.abs(newStart - event.startDate) > 1000) {
        logs.push({ eventId: req.params.id, message: 'Start date/time updated', timestamp: now });
        event.startDate = newStart;
      }
    }

    if (endDate) {
      const newEnd = new Date(endDate);
      if (Math.abs(newEnd - event.endDate) > 1000) {
        logs.push({ eventId: req.params.id, message: 'End date/time updated', timestamp: now });
        event.endDate = newEnd;
      }
    }

    if (event.endDate <= event.startDate) return res.status(400).json({ message: 'End date/time must be after start date/time' });

    await event.save();
    if (logs.length > 0) await EventLog.insertMany(logs);

    const updated = await Event.findById(req.params.id).populate('profiles', 'name timezone');
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getEventLogs = async (req, res) => {
  try {
    const logs = await EventLog.find({ eventId: req.params.id }).sort({ timestamp: -1 });
    res.json(logs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getEvents, createEvent, updateEvent, getEventLogs };
