const express = require('express');
const router = express.Router();
const { getEvents, createEvent, updateEvent, getEventLogs } = require('../controllers/eventController');

router.get('/', getEvents);
router.post('/', createEvent);
router.put('/:id', updateEvent);
router.get('/:id/logs', getEventLogs);

module.exports = router;
