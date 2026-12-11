import express from "express";
import { createProjectController, getAllProjectsController } from "../controllers/project.controller.js";

const router = express.Router();
router.post("/", createProjectController);
router.get('/', getAllProjectsController);

export default router;