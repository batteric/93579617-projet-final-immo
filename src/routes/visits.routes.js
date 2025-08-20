const router = require('express').Router();
const { authRequired } = require('../middleware/auth');
const validate = require('../middleware/validate');
const ctrl = require('../controllers/visits.controller');

/**
 * @swagger
 * tags:
 *   name: Visits
 *   description: Gestion des visites
 */

/**
 * @swagger
 * /visits:
 *   get:
 *     summary: Lister toutes les visites
 *     tags: [Visits]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Liste des visites
 */
router.get('/', authRequired, ctrl.list);

/**
 * @swagger
 * /visits/{id}:
 *   get:
 *     summary: Récupérer une visite par ID
 *     tags: [Visits]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la visite
 *     responses:
 *       200:
 *         description: Visite trouvée
 */
router.get('/:id', authRequired, ctrl.getOne);

/**
 * @swagger
 * /visits:
 *   post:
 *     summary: Créer une visite
 *     tags: [Visits]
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
 *               visitor: { type: string }
 *               date: { type: string, format: date-time }
 *     responses:
 *       201:
 *         description: Visite créée
 */
router.post('/', authRequired, ctrl.createValidators, validate, ctrl.create);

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
