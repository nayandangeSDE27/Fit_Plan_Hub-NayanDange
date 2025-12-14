const Subscription = require('../models/Subscription');
const Plan = require('../models/Plan');

// @desc    Subscribe to a plan
// @route   POST /api/subscriptions
const subscribeToPlan = async (req, res) => {
    try {
        const { planId } = req.body;

        // Check if already subscribed
        const existingSub = await Subscription.findOne({ user: req.user.id, plan: planId });
        if (existingSub) {
            return res.status(400).json({ message: 'Already subscribed to this plan' });
        }

        // Create subscription
        const sub = await Subscription.create({
            user: req.user.id,
            plan: planId
        });

        res.status(201).json({ message: 'Subscription successful', sub });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get my purchased plans
// @route   GET /api/subscriptions/my-plans
const getMyPlans = async (req, res) => {
    try {
        const subs = await Subscription.find({ user: req.user.id })
            .populate('plan'); // Get the full plan details
        
        res.json(subs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { subscribeToPlan, getMyPlans };