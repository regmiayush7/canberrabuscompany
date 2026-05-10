const jwt = require('jsonwebtoken');

exports.verifyToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    if (!authHeader) {
        return res.status(403).send({ message: 'No token provided!' });
    }

    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : authHeader;

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(401).send({ message: 'Unauthorized!' });
        }

        req.userId = decoded.id || decoded.user_id || null;
        req.user = {
            id: req.userId,
            role: decoded.role || decoded.userRole || null,
        };
        next();
    });
};

exports.checkRole = (roles) => {
    return (req, res, next) => {
        if (!req.user || !req.user.role) {
            return res.status(401).send({ message: 'Role information missing' });
        }

        const userRole = req.user.role;

        if (!roles.includes(userRole)) {
            return res.status(403).send({ message: 'Forbidden: insufficient role' });
        }
        next();
    };
};