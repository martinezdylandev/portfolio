import cors from "cors";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import contactRoutes from "../routes/contact-routes/contactRoutes.js";
import projectRoutes from "../routes/project-routes/projectRoutes.js";
import { corsOptions } from "./data/serverData.js";

const server = express();

/* Middlewares */
server.use(express.json());
server.use(cors(corsOptions));

/* Static files */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const clientDistPath = path.join(__dirname, "../../../client/dist");
server.use(express.static(clientDistPath));

/* API Routes */
server.use("/api/contact", contactRoutes);
server.use("/api/projects", projectRoutes);

/* Catch all route */
server.get("/{*splat}", (__, res) => {
   res.sendFile(path.join(clientDistPath, "index.html"));
});

export default server;
