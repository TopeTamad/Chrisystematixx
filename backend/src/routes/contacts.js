const express = require('express');
const { body, validationResult } = require('express-validator');
const { authRequired } = require('../middleware/auth');
const { Contact } = require('../models/Contact');

const router = express.Router();

// Public: create contact message
router.post(
  '/',
  body('name').isString().notEmpty(),
  body('email').isEmail(),
  body('message').isString().notEmpty(),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const item = await Contact.create(req.body);
    res.status(201).json({ ok: true, id: item.id });
  }
);

// Admin: list all contacts (newest first)
router.get('/', authRequired, async (req, res) => {
  const items = await Contact.findAll({ order: [['createdAt', 'DESC']] });
  res.json(items);
});

// Admin: delete a contact
router.delete('/:id', authRequired, async (req, res) => {
  const item = await Contact.findByPk(req.params.id);
  if (!item) return res.status(404).json({ error: 'Not found' });
  await item.destroy();
  res.json({ ok: true });
});

module.exports = router;
