const router = require('express').Router();
const { register, login, refresh, registerValidators, loginValidators } = require('../controllers/auth.controller');
const validate = require('../middleware/validate');

/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Gestion de l'authentification
 */

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Créer un compte utilisateur
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name: { type: string }
 *               email: { type: string }
 *               password: { type: string }
 *               role: { type: string, enum: [client, agent, proprietaire, admin] }
 *     responses:
 *       201:
 *         description: Utilisateur créé avec succès
 */
router.post('/register', registerValidators, validate, register);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Connexion utilisateur
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email: { type: string }
 *               password: { type: string }
 *     responses:
 *       200:
 *         description: Connexion réussie avec accessToken
 */
router.post('/login', loginValidators, validate, login);

/**
 * @swagger
 * /auth/refresh:
 *   post:
 *     summary: Rafraîchir le token
 *     tags: [Auth]
 *     responses:
 *       200:
 *         description: Nouveau accessToken
 */
router.post('/refresh', refresh);

module.exports = router;
