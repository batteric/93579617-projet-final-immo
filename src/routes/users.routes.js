const router = require('express').Router();
const { authRequired } = require('../middleware/auth');
const { requireRoles } = require('../middleware/roles');
const validate = require('../middleware/validate');
const ctrl = require('../controllers/users.controller');

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: Gestion des utilisateurs
 */

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Liste tous les utilisateurs (admin uniquement)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Liste des utilisateurs récupérée
 *       403:
 *         description: Accès refusé
 */
router.get('/', authRequired, requireRoles('admin'), ctrl.list);

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: Récupère un utilisateur par ID (admin uniquement)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de l'utilisateur
 *     responses:
 *       200:
 *         description: Utilisateur récupéré
 *       404:
 *         description: Utilisateur non trouvé
 */
router.get('/:id', authRequired, requireRoles('admin'), ctrl.getOne);

/**
 * @swagger
 * /users:
 *   post:
 *     summary: Crée un utilisateur (admin uniquement)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               role:
 *                 type: string
 *     responses:
 *       201:
 *         description: Utilisateur créé
 *       400:
 *         description: Données invalides
 */
router.post('/', authRequired, requireRoles('admin'), ctrl.createValidators, validate, ctrl.create);

/**
 * @swagger
 * /visits/{id}:
 *   put:
 *     summary: Mettre à jour entièrement une visite
 *     tags: [Visits]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la visite à mettre à jour
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               property: { type: string }
 *               visitor: { type: string }
 *               date: { type: string, format: date-time }
 *     responses:
 *       200:
 *         description: Visite mise à jour
 *       404:
 *         description: Visite non trouvée
 */
router.put('/:id', authRequired, ctrl.update);

/**
 * @swagger
 * /visits/{id}:
 *   patch:
 *     summary: Mettre à jour partiellement une visite
 *     tags: [Visits]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la visite à mettre à jour partiellement
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               property: { type: string }
 *               visitor: { type: string }
 *               date: { type: string, format: date-time }
 *     responses:
 *       200:
 *         description: Visite mise à jour partiellement
 *       404:
 *         description: Visite non trouvée
 */
router.patch('/:id', authRequired, ctrl.partial);

/**
 * @swagger
 * /visits/{id}:
 *   delete:
 *     summary: Supprimer une visite
 *     tags: [Visits]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la visite à supprimer
 *     responses:
 *       200:
 *         description: Visite supprimée
 *       404:
 *         description: Visite non trouvée
 */
router.delete('/:id', authRequired, ctrl.remove);


module.exports = router;
