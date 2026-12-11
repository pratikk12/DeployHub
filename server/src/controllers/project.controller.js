import {
    createProject,
    getAllProjects,
    getProjectById,
    deleteProject,
    updateProject,
} from "../services/project.service.js";

export async function createProjectController(req, res) {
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

export async function getAllProjectsController(req, res) {
    try {
        const projects = await getAllProjects();

        return res.status(200).json({
            success: true,
            count: projects.length,
            data: projects,
        });
    } catch (error) {
        console.error(`get all projects error : ${error}`);

        return res.status(500).json({
            success: false,
            message: "Internal server error.",
        })
    }
}

export async function getProjectController(req, res) {
    try {
        const { projectId } = req.params;

        const project = await getProjectById(projectId);
        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }
        return res.status(200).json({
            success: true,
            data: project
        })

    } catch (error) {
        console.error(`Get project error : ${error}`);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        })
    }
}

export async function deleteProjectController(req, res) {
    try {
        const { projectId } = req.params;

        const project = await deleteProject(projectId);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Project deleted successfully",
            data: project,
        });

    } catch (error) {
        console.error(`Delete Project Error : ${error}`)
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        })
    }
}

export async function updateProjectController(req, res) {
    try {

        const { projectId } = req.params;
        const { name, repositoryUrl } = req.body;

        if (name === undefined && repositoryUrl === undefined) {
            return res.status(400).json({
                success: false,
                message: "At least one field is required to update the project."
            });
        }

        if (name !== undefined && (typeof name !== "string" || !name.trim())) {
            return res.status(400).json({
                success: false,
                message: "Project name must be non-empty string.",
            });
        }

        if (repositoryUrl !== undefined && (typeof repositoryUrl !== "string" || !repositoryUrl.trim())) {
            return res.status(400).json({
                success: false,
                message: "Repository URL must be non-empty string.",
            });
        }

        const updateData = {};

        if (name !== undefined) {
            updateData.name = name.trim()
        }
        if (repositoryUrl !== undefined) {
            updateData.repositoryUrl = repositoryUrl.trim()
        }

        const project = await updateProject(projectId, updateData);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "project not found.",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Project updated successfully.",
            data: project,
        });

    } catch (error) {
        console.error(`Update project error ${error}`);
        return res.status(500).json({
            success: false,
            message: "Internal server error."
        })
    }
}