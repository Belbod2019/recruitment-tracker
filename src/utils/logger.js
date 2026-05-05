const morgan = require('morgan');
const fs = require('fs');
const path = require('path');

// Create a logs directory if it doesn't exist
const logsDir = path.join(process.cwd(), 'logs');
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir);
}

// Write logs to a file
const accessLogStream = fs.createWriteStream(
  path.join(logsDir, 'access.log'),
  { flags: 'a' } // 'a' means append, not overwrite
);

// Log to console in development
const devLogger = morgan('dev');

// Log to file in production
const fileLogger = morgan('combined', { stream: accessLogStream });

const logger = (req, res, next) => {
  if (process.env.NODE_ENV === 'development') {
    devLogger(req, res, next);
  } else {
    fileLogger(req, res, next);
  }
};

module.exports = logger;