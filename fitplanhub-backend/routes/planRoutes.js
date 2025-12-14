const express = require('express');
const router = express.Router();
const { createPlan, getAllPlans, updatePlan, deletePlan } = require('../controllers/planController');
const { protect, trainerOnly } = require('../middleware/authMiddleware');

router.get('/', getAllPlans);
// These routes need protection AND trainer role
router.post('/', protect, trainerOnly, createPlan);
router.put('/:id', protect, trainerOnly, updatePlan);
router.delete('/:id', protect, trainerOnly, deletePlan);

module.exports = router;