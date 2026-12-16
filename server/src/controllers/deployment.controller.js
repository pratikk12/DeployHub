import { createDeployment, getDeploymentById, getDeploymentLogs } from "../services/deployment.service.js";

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

export async function getDeploymentByIdController(req, res) {
    try {
        const { deploymentId } = req.params;

        const deployment = await getDeploymentById(deploymentId)

        if (!deployment) {
            return res.status(404).json({
                success: false,
                message: "Deployment not found.",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Deployment fetch successfullly",
            data: deployment,
        });

    } catch (error) {
        console.error("Get deployment by id error : ", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
}

export async function getDeploymentLogsController(req, res) {
    try {

        const { deploymentId } = req.params;

        const deployemnt = await getDeploymentById(deploymentId);

        if (!deployemnt) {
            return res.status(404).json({
                success: false,
                message: "Deployment not found.",
            });
        }

        const logs = await getDeploymentLogs(deploymentId);
        return res.status(200).json({
            success: true,
            message: "Logs fetched successfully.",
            data: logs,
        });
    } catch (error) {
        console.error("Deployment Logs error : ", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error.",
        });
    }

}
