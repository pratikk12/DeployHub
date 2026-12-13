import express from "express"
import { createDeploymentController } from "../controllers/deployment.controller.js";


const router = express.Router();

router.post("/:projectId/deployments", createDeploymentController);
export default router;