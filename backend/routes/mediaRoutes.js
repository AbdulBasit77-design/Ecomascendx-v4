const express = require('express');
const router = express.Router();
const { uploadMedia, getMedia, deleteMedia } = require('../controllers/mediaController');
const { protect, authorize } = require('../middleware/authMiddleware');
const { upload } = require('../config/cloudinary');

router.get('/', protect, authorize('admin', 'editor'), getMedia);
router.post('/', protect, authorize('admin', 'editor'), upload.single('image'), uploadMedia);
router.delete('/:id', protect, authorize('admin', 'editor'), deleteMedia);

module.exports = router;
