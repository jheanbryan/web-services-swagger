const express = require('express');
const bodyParser = require('body-parser');
const usersRoutes = require('./routes/users');
const { errorHandler } = require('./utils/errorHandler');

const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

const app = express();
const PORT = process.env.PORT || 3000;

// --- Configuração do Swagger ---
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API de Usuários (CRUD)',
      version: '1.0.0',
      description: 'Documentação da API com Swagger'
    },
    servers: [
      {
        url: `http://localhost:${PORT}`,
      }
    ],
  },
  apis: ['./routes/users.js']  // <<< MUITO IMPORTANTE
};

const specs = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));


// Middleware
app.use(bodyParser.json());

// Rotas
app.use('/api/users', usersRoutes);

// Tratamento de erros
app.use(errorHandler);

// Servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
  console.log(`Documentação: http://localhost:${PORT}/api-docs`);
});
