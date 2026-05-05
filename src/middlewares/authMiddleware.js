const jwt = require('jsonwebtoken');
const User = require('../models/User');

// 🔐 Protect middleware — checks if user is logged in
const protect = async (req, res, next) => {
  try {
    let token;

    // Check if token was sent in the Authorization header
    // Format: "Bearer eyJhbGci..."
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer')
    ) {
      token = req.headers.authorization.split(' ')[1];
    }

    // If no token found, reject the request
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized, no token provided',
      });
    }

    // Verify the token is valid and not expired
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach the logged in user to the request object
    req.user = await User.findById(decoded.id);

    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'User no longer exists',
      });
    }

    next(); // Move to the next middleware or controller

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized, token is invalid or expired',
    });
  }
};

// 👑 Authorize middleware — checks if user has the right role
// Usage: authorize('admin', 'recruiter')
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Access denied. Only ${roles.join(', ')} can perform this action`,
      });
    }
    next();
  };
};

module.exports = { protect, authorize };