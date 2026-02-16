const express = require('express');
const router = express.Router();
const { getStats, getTotalReach } = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/stats', protect, authorize('admin', 'editor'), getStats);
router.get('/total-reach', protect, authorize('admin', 'editor'), getTotalReach);

module.exports = router;
