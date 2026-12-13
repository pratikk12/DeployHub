import prisma from "../config/database.js";

export async function createDeployment(projectId) {
    const project = await prisma.project.findUnique({
        where: {
            id: projectId,
        },
    });

    if (!project) {
        return null;
    }

    //deployment record

    const deployment = await prisma.deployment.create({
        data: {
            projectId: project.id,
        },
    });

    return deployment;
}