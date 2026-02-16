const rateLimit = require('express-rate-limit');

/**
 * Custom rate limiter middleware
 * 
 * Configurable via environment variables:
 * - RATE_LIMIT_WINDOW_MS: Window size in milliseconds
 * - RATE_LIMIT_MAX: Max requests per window
 */

const apiLimiter = rateLimit({
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // Default 15 minutes
    max: parseInt(process.env.RATE_LIMIT_MAX) || 1000, // Increased to 1000 for development
    message: {
        message: 'Too many requests from this IP, please try again after 15 minutes',
    },
    standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
    legacyHeaders: false, // Disable the `X-RateLimit-*` headers
    handler: (req, res, next, options) => {
        res.status(429).json(options.message);
    },
});

module.exports = { apiLimiter };
