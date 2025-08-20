const router = require('express').Router();
const { authRequired } = require('../middleware/auth');
const { requireRoles } = require('../middleware/roles');
const validate = require('../middleware/validate');
const ctrl = require('../controllers/contracts.controller');

/**
 * @swagger
 * tags:
 *   name: Contracts
 *   description: Gestion des contrats
 */

/**
 * @swagger
 * /contracts:
 *   get:
 *     summary: Lister tous les contrats
 *     tags: [Contracts]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Liste des contrats
 */
router.get('/', authRequired, requireRoles('agent', 'proprietaire', 'admin'), ctrl.list);

/**
 * @swagger
 * /contracts/{id}:
 *   get:
 *     summary: Récupérer un contrat par ID
 *     tags: [Contracts]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID du contrat
 *     responses:
 *       200:
 *         description: Contrat trouvé
 */
router.get('/:id', authRequired, requireRoles('agent', 'proprietaire', 'admin'), ctrl.getOne);

/**
 * @swagger
 * /contracts:
 *   post:
 *     summary: Créer un contrat
 *     tags: [Contracts]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               property: { type: string }
 *               client: { type: string }
 *               startDate: { type: string, format: date }
 *               endDate: { type: string, format: date }
 *     responses:
 *       201:
 *         description: Contrat créé
 */
router.post('/', authRequired, requireRoles('agent', 'proprietaire', 'admin'), ctrl.createValidators, validate, ctrl.create);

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
