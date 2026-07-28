const express = require('express');
const router = express.Router();
const { getProfiles, createProfile, updateProfile } = require('../controllers/profileController');

router.get('/', getProfiles);
router.post('/', createProfile);
router.put('/:id', updateProfile);

module.exports = router;
