const router = require('express').Router();
const swaggerUi = require('swagger-ui-express');
const swaggerJSDoc = require('swagger-jsdoc');

const authRoutes = require('./auth.routes');
const userRoutes = require('./users.routes');
const propertyRoutes = require('./properties.routes');
const visitRoutes = require('./visits.routes');
const contractRoutes = require('./contracts.routes');

const options = {
  definition: {
    openapi: '3.0.0',
    info: { title: 'Plateforme Immobilière API', version: '1.0.0' },
    servers: [{ url: '/api' }],
  },
  apis: [
    './src/routes/*.js',        // toutes tes routes
    './src/controllers/*.js'    // tes contrôleurs si tu veux documenter les réponses détaillées
  ],
};

const swaggerSpec = swaggerJSDoc(options);

// Documentation
router.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Routes
router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/properties', propertyRoutes);
router.use('/visits', visitRoutes);
router.use('/contracts', contractRoutes);

module.exports = router;
