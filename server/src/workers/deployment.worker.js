import { Worker } from "bullmq";

const deploymentWorker = new Worker('deployment-queue',
    async (job) => {
        console.log("-------");
        console.log("Processing deployment job");
        console.log("job id : ", job.id);
        console.log("job name: ", job.name);
        console.log("job data: ", job.data);

        // Actual deployment logic will be added here later

        console.log("Deployment job processed successfully.");

        return {
            success: true,
            message: "Test deployment job completed"
        };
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
