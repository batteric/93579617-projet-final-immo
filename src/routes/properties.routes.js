const router = require('express').Router();
const { authRequired } = require('../middleware/auth');
const { requireRoles } = require('../middleware/roles');
const validate = require('../middleware/validate');
const ctrl = require('../controllers/properties.controller');

/**
 * @swagger
 * tags:
 *   name: Properties
 *   description: Gestion des biens immobiliers
 */

/**
 * @swagger
 * /properties:
 *   get:
 *     summary: Liste tous les biens
 *     tags: [Properties]
 *     responses:
 *       200:
 *         description: Liste des biens récupérée avec succès
 */
router.get('/', ctrl.list);

/**
 * @swagger
 * /properties/{id}:
 *   get:
 *     summary: Récupère un bien par ID
 *     tags: [Properties]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID du bien
 *     responses:
 *       200:
 *         description: Bien récupéré avec succès
 *       404:
 *         description: Bien non trouvé
 */
router.get('/:id', ctrl.getOne);

/**
 * @swagger
 * /properties:
 *   post:
 *     summary: Crée un nouveau bien
 *     tags: [Properties]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               price:
 *                 type: number
 *               location:
 *                 type: string
 *               type:
 *                 type: string
 *               owner:
 *                 type: string
 *     responses:
 *       201:
 *         description: Bien créé
 *       400:
 *         description: Données invalides
 */
router.post('/', authRequired, requireRoles('agent', 'proprietaire', 'admin'), ctrl.createValidators, validate, ctrl.create);

/**
 * @swagger
 * /properties/{id}:
 *   put:
 *     summary: Met à jour un bien existant
 *     tags: [Properties]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID du bien
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Bien mis à jour
 *       404:
 *         description: Bien non trouvé
 */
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
