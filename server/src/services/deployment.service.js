import prisma from "../config/database.js";
import deploymentQueue from "../queues/deployment.queue.js";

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

    //add deployment job to bullMQ
    const job = await deploymentQueue.add("deploy-project", {
        deploymentId: deployment.id,
        projectId: project.id,
        repositoryUrl: project.repositoryUrl,
    });

    return deployment;
}

export async function getDeploymentById(deploymentId) {
    const deployment = await prisma.deployment.findUnique({
        where: {
            id: deploymentId,
        },
    });
    return deployment;
}

export async function getDeploymentLogs(deploymentId) {
    const logs = await prisma.buildLog.findMany({
        where: {
            deploymentId,
        },
        orderBy: {
            createdAt: "asc",
        },
    });
    return logs;
}