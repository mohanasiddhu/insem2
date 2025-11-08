const express = require('express');
const bodyParser = require('body-parser');
const { setRoutes } = require('./routes/index');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Set up routes
setRoutes(app);

// Error handling middleware
app.use(errorHandler);

module.exports = app;