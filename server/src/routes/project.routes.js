import express from "express";
import { createProjectCotroller } from "../controllers/project.controller.js";

const router = express.Router();
router.post("/", createProjectCotroller);

export default router;