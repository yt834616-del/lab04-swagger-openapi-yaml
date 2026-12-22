
import express from 'express';
import swaggerUi from 'swagger-ui-express';
import YAML from 'yamljs';

import customersRouter from './routes/customers.routes';
import productsRouter from './routes/products.routes';
import ordersRouter from './routes/orders.routes';

const app = express();
const PORT = 3000;

app.use(express.json());

const swaggerDocument = YAML.load('./openapi.yaml');

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.get('/', (req, res) => {
  res.send('Lab 4 - Swagger OpenAPI Server is running!');
});

app.use('/customers', customersRouter);
app.use('/products', productsRouter);
app.use('/orders', ordersRouter);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`Swagger Docs: http://localhost:${PORT}/api-docs`);
});
