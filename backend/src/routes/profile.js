const express = require('express');
const { authRequired } = require('../middleware/auth');
const { Profile } = require('../models/Profile');

const router = express.Router();

// Public: get single profile (first row)
router.get('/', async (req, res) => {
  const item = await Profile.findOne({ order: [['createdAt', 'ASC']] });
  res.json(item || null);
});

// Admin: upsert profile
router.put('/', authRequired, async (req, res) => {
  let item = await Profile.findOne({ order: [['createdAt', 'ASC']] });
  if (!item) {
    item = await Profile.create(req.body);
  } else {
    await item.update(req.body);
  }
  res.json(item);
});

module.exports = router;
