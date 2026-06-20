import dotenv from "dotenv";
import app from "./src/app.js";
import { connectDatabase } from "./src/config/database.js";
import { startEventConsumer } from "./src/messaging/eventConsumer.js";

dotenv.config();

const PORT = process.env.PORT || 3001;

async function startServer() {
  await connectDatabase();

  await startEventConsumer();

  app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
  });
}

startServer();