const express = require('express');
const router = express.Router();
const { subscribeToPlan, getMyPlans } = require('../controllers/subscriptionController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, subscribeToPlan);
router.get('/my-plans', protect, getMyPlans);

module.exports = router;