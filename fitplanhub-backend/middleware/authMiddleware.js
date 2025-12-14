const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Protect routes: User must be logged in
const protect = async (req, res, next) => {
    let token;

    // Check for token in headers (Bearer abc123xyz...)
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // Get token from header
            token = req.headers.authorization.split(' ')[1];

            // Verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Get user from the ID in the token and attach to req.user
            req.user = await User.findById(decoded.id).select('-password');

            next(); // Move to the next function
        } catch (error) {
            res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }

    if (!token) {
        res.status(401).json({ message: 'Not authorized, no token' });
    }
};

// Role check: Only Trainers allowed
const trainerOnly = (req, res, next) => {
    if (req.user && req.user.role === 'TRAINER') {
        next();
    } else {
        res.status(403).json({ message: 'Access denied. Trainers only.' });
    }
};

module.exports = { protect, trainerOnly };