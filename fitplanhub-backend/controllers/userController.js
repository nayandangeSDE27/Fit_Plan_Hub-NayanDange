const User = require('../models/User');
const Plan = require('../models/Plan');
const Subscription = require('../models/Subscription');

// @desc    Follow a trainer
// @route   POST /api/users/follow/:trainerId
const followTrainer = async (req, res) => {
    try {
        const trainerId = req.params.trainerId;

        // Add to array, but only if not already there ($addToSet)
        await User.findByIdAndUpdate(req.user.id, {
            $addToSet: { followedTrainers: trainerId }
        });

        res.json({ message: 'Trainer followed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Unfollow a trainer
// @route   POST /api/users/unfollow/:trainerId
const unfollowTrainer = async (req, res) => {
    try {
        const trainerId = req.params.trainerId;

        // Remove from array ($pull)
        await User.findByIdAndUpdate(req.user.id, {
            $pull: { followedTrainers: trainerId }
        });

        res.json({ message: 'Trainer unfollowed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get personalized feed
// @route   GET /api/users/feed
const getUserFeed = async (req, res) => {
    try {
        const currentUser = await User.findById(req.user.id);
        
        // 1. Get plans created by trainers I follow
        const feedPlans = await Plan.find({
            trainer: { $in: currentUser.followedTrainers }
        }).populate('trainer', 'name');

        // 2. Get list of plan IDs I have bought
        const mySubs = await Subscription.find({ user: req.user.id });
        const purchasedPlanIds = mySubs.map(sub => sub.plan.toString());

        // 3. Mark plans as "purchased" or "locked"
        // This is important for the frontend to show a Lock Icon or Full View
        const feedWithStatus = feedPlans.map(plan => {
            const isPurchased = purchasedPlanIds.includes(plan.id);
            return {
                ...plan._doc, // Spread existing plan data
                isPurchased: isPurchased,
                // If not purchased, hide the description (Access Control)
                description: isPurchased ? plan.description : "Subscribe to view full details",
                duration: isPurchased ? plan.duration : "Locked"
            };
        });

        res.json(feedWithStatus);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { followTrainer, unfollowTrainer, getUserFeed };