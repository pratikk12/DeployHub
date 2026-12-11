import prisma from '../config/database.js';
const DEVELOPMENT_USER_EMAIL = 'localuser@deployhub.test';

export async function createProject({ name, repositoryUrl }) {
    // Find/Create temporary development user (No Authentication right now)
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

export async function getAllProjects() {
    const owner = await prisma.user.findUnique({
        where: {
            email: DEVELOPMENT_USER_EMAIL
        }
    });

    if (!owner) {
        return [];
    }

    const projects = await prisma.project.findMany({
        where: {
            ownerId: owner.id,
        },
        orderBy: {
            createdAt: "desc",
        },
    });

    return projects;
};

export async function getProjectById(projectId) {
    const owner = await prisma.user.findUnique({
        where: {
            email: DEVELOPMENT_USER_EMAIL,
        },
    });

    if (!owner) {
        return null;
    }

    const project = await prisma.project.findFirst({
        where: {
            id: projectId,
            ownerId: owner.id,
        },
    });

    return project;
}

export async function deleteProject(projectId) {
    const owner = await prisma.user.findUnique({
        where: {
            email: DEVELOPMENT_USER_EMAIL,
        },
    });

    if (!owner) {
        return null;
    }

    const project = await prisma.project.findFirst({
        where: {
            id: projectId,
            ownerId: owner.id,
        },
    });

    if (!project) {
        return null;
    }

    const deletedProject = await prisma.project.delete({
        where: {
            id: project.id,
        },
    });

    return deletedProject;
}


export async function updateProject(projectId, updateData) {
    const owner = await prisma.user.findUnique({
        where: {
            email: DEVELOPMENT_USER_EMAIL,
        },
    });

    if (!owner) {
        return null;
    }

    const project = await prisma.project.findFirst({
        where: {
            id: projectId,
            ownerId: owner.id,
        },
    });

    if (!project) {
        return null;
    }

    const updatedProject = await prisma.project.update({
        where: {
            id: project.id,
        },
        data: updateData
    });

    return updatedProject;
}