import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import usuariosRouter from "./routes/usuarios.js";

dotenv.config(); // Cargar variables del entorno

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/usuarios", usuariosRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});