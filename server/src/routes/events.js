const express = require('express');
const Event = require('../models/Event');
const { requireRole } = require('../middleware/auth');
const router = express.Router();

router.get('/', async (req, res) => {
  const events = await Event.findAll({ order: [['start_at','ASC']] });
  res.json(events);
});

router.post('/', requireRole('ADMIN','EDITOR'), async (req, res) => {
  const e = await Event.create(req.body);
  res.status(201).json(e);
});

module.exports = router;
