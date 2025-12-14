const express = require('express');
const router = express.Router();
const { followTrainer, unfollowTrainer, getUserFeed } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.put('/follow/:trainerId', protect, followTrainer);
router.put('/unfollow/:trainerId', protect, unfollowTrainer);
router.get('/feed', protect, getUserFeed);

module.exports = router;
