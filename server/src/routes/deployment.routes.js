import express from "express"
import { createDeploymentController, getDeploymentByIdController } from "../controllers/deployment.controller.js";


const router = express.Router();

router.post("/:projectId/deployments", createDeploymentController);
router.get("/deployments/:deploymentId", getDeploymentByIdController);
export default router;