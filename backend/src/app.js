import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import petRoutes from "./routes/petRoutes.js";
import adoptionRequestRoutes from "./routes/adoptionRequestRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import auditoriaRoutes from "./routes/auditoriaRoutes.js";
import { swaggerSpec } from "./docs/swagger.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use("/pets", petRoutes);
app.use("/solicitacoes", adoptionRequestRoutes);
app.use("/users", userRoutes);
app.use("/auditorias", auditoriaRoutes);

app.get("/", (req, res) => {
  res.send("Microserviço de Adoção de Pets funcionando!");
});

export default app;