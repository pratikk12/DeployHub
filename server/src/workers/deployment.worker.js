import "dotenv/config";
import { Worker } from "bullmq";
import prisma from "../config/database.js";
import { cloneRepository } from "../services/git.service.js";

const deploymentWorker = new Worker('deployment-queue',
    async (job) => {
        console.log("-------");
        console.log("Processing deployment job");
        console.log("job id : ", job.id);
        console.log("job name: ", job.name);
        console.log("job data: ", job.data);

        const { deploymentId } = job.data;

        try {

            await prisma.deployment.update({
                where: {
                    id: deploymentId,
                },
                data: {
                    status: "CLONING",
                },
            });

            console.log("Deployment status updated to cloning.");

            await prisma.buildLog.create({
                data: {
                    deploymentId,
                    message: "Deployment wokrer has started processing the job.",
                    level: "INFO",
                },
            });

            console.log("BuildLog created successfully");

            // Starting repository cloning
            await prisma.buildLog.create({
                data: {
                    deploymentId,
                    message: "Starting repository cloning...",
                    level: "INFO",
                },
            });

            const clonedPath = await cloneRepository(
                job.data.reposotoryUrl,
                deploymentId
            );
            console.log("Repository cloned successfully: ", clonedPath);

            //Save cloning success log
            await prisma.buildLog.create({
                data: {
                    deploymentId,
                    message: "Repository cloned successfully.",
                    level: "INFO",
                },
            });

            return {
                success: true,
                message: "Repository cloned successfully.",
                clonedPath,
            }

        } catch (error) {
            console.error("Deployment processing failed:", error.message);

            //Update deployment and create error log
            try {
                await prisma.$transaction([
                    prisma.deployment.update({
                        where: {
                            id: deploymentId,
                        },
                        data: {
                            status: "FAILED",
                            finishedAt: new Date(),
                        },
                    }),

                    prisma.buildLog.create({
                        data: {
                            deploymentId,
                            message: `Deployment failed : ${error.message}`,
                            level: "ERROR",
                        },
                    }),
                ]);
                console.log("Deployment marked as");

            } catch (dbError) {
                console.error(
                    "Failed to update deployment failure details:",
                    dbError.message
                );
            }
            throw error;
        }
    },
    {
        connection: {
            host: "127.0.0.1",
            port: 6379
        },
    }
);

//Successfully completed jobs
deploymentWorker.on("completed", (job) => {
    console.log(`job ${job.id} completed`);
});

//Failed jobs
deploymentWorker.on("failed", (job, error) => {
    console.log(`job ${job.id} failed`, error.message);
});

//Worker-level Errors
deploymentWorker.on("error", (error) => {
    console.log(`worker error`, error);
});

console.log("Deployment worker is listening for jobs");
