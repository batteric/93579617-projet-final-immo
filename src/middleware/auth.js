const jwt = require('jsonwebtoken');


function signAccess(payload) {
return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '15m' });
}


function signRefresh(payload) {
return jwt.sign(payload, process.env.REFRESH_JWT_SECRET, { expiresIn: process.env.REFRESH_JWT_EXPIRES_IN || '7d' });
}


function authRequired(req, res, next) {
const header = req.headers.authorization || '';
const token = header.startsWith('Bearer ') ? header.slice(7) : null;
if (!token) return res.status(401).json({ message: 'Token manquant' });
try {
const decoded = jwt.verify(token, process.env.JWT_SECRET);
req.user = decoded;
next();
} catch (e) {
return res.status(401).json({ message: 'Token invalide/expiré' });
}
}


function refreshRequired(req, res, next) {
const token = req.body.refreshToken;
if (!token) return res.status(401).json({ message: 'refreshToken manquant' });
try {
const decoded = jwt.verify(token, process.env.REFRESH_JWT_SECRET);
req.refreshUser = decoded;
next();
} catch (e) {
return res.status(401).json({ message: 'refreshToken invalide/expiré' });
}
}


module.exports = { authRequired, signAccess, signRefresh, refreshRequired };