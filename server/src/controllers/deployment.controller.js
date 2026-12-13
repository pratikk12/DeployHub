import { createDeployment } from "../services/deployment.service.js";

export async function createDeploymentController(req, res) {
    try {
        const { projectId } = req.params;

        const deployment = await createDeployment(projectId);

        if (!deployment) {
            return res.status(404).json({
                success: false,
                message: "Project not found."
            });
        }
        return res.status(201).json({
            success: true,
            message: "Deployment created successfully.",
            data: deployment,
        })
    } catch (error) {
        console.error("Create deployment error : ", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        })

    }
}