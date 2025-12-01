const express = require('express');
const multer = require('multer');
const { authRequired } = require('../middleware/auth');
const { cloudinary } = require('../utils/cloudinary');

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } });

// Admin-only image upload -> returns a URL
router.post('/image', authRequired, upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
    const encoded = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;
    const result = await cloudinary.uploader.upload(encoded, { folder: 'chrisystematixx' });
    return res.json({ url: result.secure_url });
  } catch (e) {
    return res.status(500).json({ error: 'Upload failed' });
  }
});

module.exports = router;
