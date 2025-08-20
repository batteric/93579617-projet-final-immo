const express = require('express');
const morgan = require('morgan');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const { errorHandler, notFound } = require('./middleware/errorHandler');
const routes = require('./routes');


const app = express();


// Middlewares globaux
app.use(helmet());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));


// CORS
const origin = process.env.CORS_ORIGIN?.split(',') || ['*'];
app.use(cors({ origin, credentials: true }));


// Rate limit global
const limiter = rateLimit({
windowMs: Number(process.env.RATE_WINDOW_MS) || 60_000,
max: Number(process.env.RATE_MAX) || 100,
standardHeaders: true,
legacyHeaders: false,
});
app.use(limiter);


// Routes
app.use('/api', routes);


// Healthcheck
app.get('/health', (req, res) => res.json({ status: 'ok' }));


// 404 & error handler
app.use(notFound);
app.use(errorHandler);


module.exports = app;