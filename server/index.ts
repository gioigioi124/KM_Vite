import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import ordersRoute from './routes/orders.js';
import dbTestRoute from './routes/db-test.js';
import checkKmRoute from './routes/check-km.js';
import checkChargedRoute from './routes/check-charged.js';
import customersRoute from './routes/customers.js';

dotenv.config();

const app = express();
const port = process.env.SERVER_PORT || 3001;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/orders', ordersRoute);
app.use('/api/db-test', dbTestRoute);
app.use('/api/check-km', checkKmRoute);
app.use('/api/check-charged', checkChargedRoute);
app.use('/api/customers', customersRoute);

app.listen(port, () => {
  console.log(`Backend server is running on http://localhost:${port}`);
});
