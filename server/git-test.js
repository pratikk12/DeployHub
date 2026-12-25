import { cloneRepository } from "./src/services/git.service.js";

async function testGitClone() {
    try {
        const repositoryUrl = "https://github.com/octocat/Hello-World.git";
        const deploymentId = "test-deployment-001";

        const clonedPath = await cloneRepository(
            repositoryUrl,
            deploymentId,
        );

        console.log("Repository cloned successfully!");
        console.log("Cloned path:", clonedPath);

    } catch (error) {
        console.error("Test git clone error : ", error.message);
    }
}

testGitClone();