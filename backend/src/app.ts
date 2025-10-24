import express from 'express';
import dotenv from 'dotenv';
import setRoutes from './routes';
import { waitForDB } from './db';

dotenv.config();
const app = express();
app.use(express.json());

setRoutes(app);

const port = Number(process.env.PORT || 3000);

async function start() {
  // Espera a que la BD esté lista antes de arrancar el servidor
  await waitForDB(20, 1500);
  app.listen(port, () => {
    console.log(`Backend listening on port ${port}`);
  });
}

start().catch((err) => {
  console.error('Failed to start app', err);
  process.exit(1);
});