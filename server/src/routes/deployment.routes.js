import express from "express"
import {
    createDeploymentController,
    getDeploymentByIdController,
    getDeploymentLogsController
} from "../controllers/deployment.controller.js";


const router = express.Router();

router.post("/:projectId/deployments", createDeploymentController);
router.get("/deployments/:deploymentId", getDeploymentByIdController);
router.get("/deployments/:deploymentId/logs", getDeploymentLogsController);
export default router;