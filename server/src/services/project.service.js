import prisma from '../config/database.js';
const DEVELOPMENT_USER_EMAIL = 'localuser@deployhub.test';

export async function createProject({ name, repositoryUrl }) {
    // Find/Create temprory development user (No Aunthenication right now)
    const owner = await prisma.user.upsert({
        where: {
            email: DEVELOPMENT_USER_EMAIL,
        },
        update: {},
        create: {
            name: "Local Development User",
            email: DEVELOPMENT_USER_EMAIL,
        }
    });
    // Create a project and associate it with owner
    const project = await prisma.project.create({
        data: {
            name,
            repositoryUrl,
            ownerId: owner.id,
        },
    });

    return project;
}

