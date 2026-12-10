import { createProject } from "../services/project.service.js";

export async function createProjectCotroller(req, res) {
    try {
        // extract data from incomming request
        const { name, repositoryUrl } = req.body;

        // validating incoming data
        if (typeof name !== "string" || !name.trim() || typeof repositoryUrl !== "string" || !repositoryUrl.trim()) {
            return res.status(400).json({
                success: false,
                message: "Project name and repositoryUrl are required"
            });
        }

        // call the project service
        const project = await createProject({
            name: name.trim(),
            repositoryUrl: repositoryUrl.trim(),
        });
        console.log("project : ", project);
        return res.status(201).json({
            success: true,
            message: "Project created successfully",
            data: project,
        })


    } catch (error) {
        console.error(`Create project error ${error}`);
        return res.status(500).json({

            success: false,
            message: "Internal server error",
        })
    }
}