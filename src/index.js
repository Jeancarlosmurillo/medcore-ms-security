const database = require('./config/database');
const express = require('express');
const bodyParser = require('body-parser');
const routes = require('./router/routes');
const cors = require('cors');
require('dotenv').config();

const port = process.env.PORT || 3000;
const app = express();

// Orígenes permitidos configurables por variable de entorno (separados por coma).
// Si no se define CORS_ORIGIN, se permite cualquier origen (útil en desarrollo).
const corsOrigin = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(',').map((o) => o.trim())
  : '*';

app.use(cors({
  origin: corsOrigin,
  credentials: false,
}));

app.use(bodyParser.json());

app.use('/api/v1', routes);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
  database();
});









