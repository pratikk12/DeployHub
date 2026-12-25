import { execFile } from "child_process";
import { promisify } from "util";
import path from "path";

const execFileAsync = promisify(execFile);

export async function cloneRepository(repositoryUrl, deploymentId) {
    const deploymentPath = path.resolve(
        process.cwd(),
        "deployments",
        deploymentId
    );

    await execFileAsync("git", [
        "clone",
        "--depth",
        "1",
        repositoryUrl,
        deploymentPath
    ]);

    return deploymentPath;
}