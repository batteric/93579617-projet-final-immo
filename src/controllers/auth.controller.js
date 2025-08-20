const jwt = require('jsonwebtoken');
const { body } = require('express-validator');
const User = require('../models/User');
const { signAccess, signRefresh } = require('../middleware/auth');


const registerValidators = [
body('name').notEmpty().withMessage('name requis'),
body('email').isEmail().withMessage('email invalide'),
body('password').isLength({ min: 6 }).withMessage('password >= 6'),
];


const loginValidators = [
body('email').isEmail(),
body('password').notEmpty(),
];


async function register(req, res) {
const { name, email, password, role } = req.body;
const exists = await User.findOne({ email });
if (exists) return res.status(409).json({ message: 'Email déjà utilisé' });
const user = await User.create({ name, email, password, role });
const accessToken = signAccess({ id: user._id, role: user.role });
const refreshToken = signRefresh({ id: user._id, role: user.role });
res.status(201).json({ user: { id: user._id, name: user.name, email: user.email, role: user.role }, accessToken, refreshToken });
}


async function login(req, res) {
const { email, password } = req.body;
const user = await User.findOne({ email }).select('+password');
if (!user) return res.status(401).json({ message: 'Identifiants invalides' });
const ok = await user.comparePassword(password);
if (!ok) return res.status(401).json({ message: 'Identifiants invalides' });
const accessToken = signAccess({ id: user._id, role: user.role });
const refreshToken = signRefresh({ id: user._id, role: user.role });
res.json({ user: { id: user._id, name: user.name, email: user.email, role: user.role }, accessToken, refreshToken });
}


async function refresh(req, res) {
const { refreshToken } = req.body;
try {
const payload = jwt.verify(refreshToken, process.env.REFRESH_JWT_SECRET);
const accessToken = signAccess({ id: payload.id, role: payload.role });
return res.json({ accessToken });
} catch (e) {
return res.status(401).json({ message: 'refreshToken invalide/expiré' });
}
}


module.exports = { register, login, refresh, registerValidators, loginValidators };