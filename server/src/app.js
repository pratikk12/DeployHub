import express from "express";
import cors from "cors";
import projectRoutes from "./routes/project.routes.js"
import deploymentRoutes from "./routes/deployment.routes.js"

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// Health check api
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "DeployHub API is running",
    });
});

app.use('/api/projects', projectRoutes);
app.use('/api/projects/', deploymentRoutes)

export default app;