import express from "express";
import { createProjectController, getAllProjectsController, getProjectController } from "../controllers/project.controller.js";

const router = express.Router();
router.post("/", createProjectController);
router.get('/', getAllProjectsController);
router.get('/:projectId', getProjectController);

export default router;