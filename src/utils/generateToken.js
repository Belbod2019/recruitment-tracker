const jwt = require('jsonwebtoken');

const generateToken = (id, role) => {
  return jwt.sign(
    { id, role },                          // Payload — what we store in the token
    process.env.JWT_SECRET,                // Secret key from .env
    { expiresIn: process.env.JWT_EXPIRES_IN } // Token expiry e.g. 7d
  );
};

module.exports = generateToken;