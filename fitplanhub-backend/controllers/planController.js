const Plan = require('../models/Plan');

// @desc    Create a new plan
// @route   POST /api/plans
// @access  Trainer only
const createPlan = async (req, res) => {
    try {
        const { title, description, price, duration } = req.body;

        const plan = await Plan.create({
            title,
            description,
            price,
            duration,
            trainer: req.user.id // Attach the logged-in trainer's ID
        });

        res.status(201).json(plan);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all plans (Public preview)
// @route   GET /api/plans
// @access  Public / User
const getAllPlans = async (req, res) => {
    try {
        // Populate creates a join to get the trainer's name
        const plans = await Plan.find().populate('trainer', 'name email');
        res.json(plans);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update plan
// @route   PUT /api/plans/:id
// @access  Trainer (Own plan only)
const updatePlan = async (req, res) => {
    try {
        const plan = await Plan.findById(req.params.id);

        if (!plan) return res.status(404).json({ message: 'Plan not found' });

        // Check if the logged-in user is the owner
        if (plan.trainer.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized to edit this plan' });
        }

        // Update fields
        const updatedPlan = await Plan.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedPlan);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete plan
// @route   DELETE /api/plans/:id
// @access  Trainer (Own plan only)
const deletePlan = async (req, res) => {
    try {
        const plan = await Plan.findById(req.params.id);

        if (!plan) return res.status(404).json({ message: 'Plan not found' });

        if (plan.trainer.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized to delete this plan' });
        }

        await plan.deleteOne();
        res.json({ message: 'Plan removed' });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createPlan, getAllPlans, updatePlan, deletePlan };