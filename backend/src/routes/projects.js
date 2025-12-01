const express = require('express');
const { body, validationResult } = require('express-validator');
const { authRequired } = require('../middleware/auth');
const { Project } = require('../models/Project');

const router = express.Router();

// Public: list published projects
router.get('/', async (req, res) => {
  const items = await Project.findAll({ where: { published: true }, order: [['order', 'ASC'], ['createdAt', 'DESC']] });
  res.json(items);
});

// Admin: list all
router.get('/all', authRequired, async (req, res) => {
  const items = await Project.findAll({ order: [['order', 'ASC'], ['createdAt', 'DESC']] });
  res.json(items);
});

// Admin: create
router.post(
  '/',
  authRequired,
  body('title').isString().notEmpty(),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const item = await Project.create(req.body);
    res.status(201).json(item);
  }
);

// Admin: update
router.put('/:id', authRequired, async (req, res) => {
  const item = await Project.findByPk(req.params.id);
  if (!item) return res.status(404).json({ error: 'Not found' });
  await item.update(req.body);
  res.json(item);
});

// Admin: delete
router.delete('/:id', authRequired, async (req, res) => {
  const item = await Project.findByPk(req.params.id);
  if (!item) return res.status(404).json({ error: 'Not found' });
  await item.destroy();
  res.json({ ok: true });
});

module.exports = router;
