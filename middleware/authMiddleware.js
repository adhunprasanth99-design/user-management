
const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
    try {
        let token;

        // Get token from request headers
        if (
            req.headers.authorization &&
            req.headers.authorization.startsWith('Bearer')
        ) {
            token = req.headers.authorization.split(' ')[1];
        }

        // Check token
        if (!token) {
            return res.status(401).json({
                success: false,
                message: 'Not authorized. No token provided'
            });
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Attach user ID to request
        req.user = decoded.id;

        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Invalid or expired token'
        });
    }
};

module.exports = { protect };
