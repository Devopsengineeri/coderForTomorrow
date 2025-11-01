import express from "express";
import database from "./database/connection.js";
import authRoutes from "./routers/authRouter.js";
import path from "path";
import dotenv from "dotenv";
import cors from "cors";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const PORT = 4545;
dotenv.config();
database();
app.use(cors());
app.use(express.json());

app.use("/api", authRoutes);
app.use("/public", express.static(path.join(__dirname, "public")));
app.listen(PORT, () => {
  console.log(`Server is Running ${PORT}`);
});
