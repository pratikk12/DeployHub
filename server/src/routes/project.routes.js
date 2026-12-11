import express from "express";
import {
    createProjectController,
    getAllProjectsController,
    getProjectController,
    deleteProjectController,
    updateProjectController
} from "../controllers/project.controller.js";

const router = express.Router();
router.post("/", createProjectController);
router.get('/', getAllProjectsController);
router.get('/:projectId', getProjectController);
router.delete('/:projectId', deleteProjectController)
router.patch('/:projectId', updateProjectController)

export default router;