const Profile = require('../models/Profile');

const getProfiles = async (req, res) => {
  try {
    const profiles = await Profile.find().sort({ createdAt: 1 });
    res.json(profiles);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createProfile = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name || !name.trim()) return res.status(400).json({ message: 'Profile name is required' });
    const existing = await Profile.findOne({ name: name.trim() });
    if (existing) return res.status(400).json({ message: 'A profile with this name already exists' });
    const profile = new Profile({ name: name.trim() });
    await profile.save();
    res.status(201).json(profile);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateProfile = async (req, res) => {
  try {
    const profile = await Profile.findById(req.params.id);
    if (!profile) return res.status(404).json({ message: 'Profile not found' });
    if (req.body.timezone) profile.timezone = req.body.timezone;
    await profile.save();
    res.json(profile);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getProfiles, createProfile, updateProfile };
