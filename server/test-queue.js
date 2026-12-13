import deploymentQueue from "./src/queues/deployment.queue.js";

async function testQueue() {
    try {
        const job = await deploymentQueue.add('test-deployment', {
            projectId: "test-project-123",
            repositoryUrl: "github-repo",
        });
        console.log("Job added successfully");
        console.log(`Job ID : ${job.id}`);
        console.log(`Job Name : ${job.name}`);
        console.log(`Job Data : ${JSON.stringify(job.data, null, 2)}`);


    } catch (error) {
        console.error(`Queue test failed : ${error}`);
    } finally {
        await deploymentQueue.close();
    }
}

testQueue();