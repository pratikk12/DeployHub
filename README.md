# DeployHub 🚀

**A Vercel-inspired platform for deploying web applications directly from GitHub repositories.**

DeployHub is a developer-focused deployment platform that aims to simplify the process of deploying web applications. The goal is to allow developers to connect their GitHub repositories, manage projects, and deploy applications with minimal configuration.

This project is being built from scratch to understand and implement the core concepts behind modern deployment platforms like Vercel.

> 🚧 **Status:** Under Active Development

---

## ✨ Features

### Implemented
- [x] Backend server setup using Node.js and Express.js.
- [x] PostgreSQL database integration.
- [x] Prisma ORM for database management.
- [x] User model and database integration.
- [x] Create a new project.
- [x] Retrieve all projects.
- [x] Retrieve a project by ID.
- [x] Update project details (name and repository URL).
- [x] Delete a project.

### Planned
- [ ] User authentication and authorization.
- [ ] GitHub repository integration.
- [ ] Connect GitHub repositories to projects.
- [ ] Automatic deployment triggered by Git pushes.
- [ ] Implement asynchronous deployment processing using BullMQ and Redis.
- [ ] Deployment logs.
- [ ] Generate unique deployment URLs.
- [ ] Project dashboard.
- [ ] Environment variable management.
- [ ] Deployment status tracking.

---

## 🛠️ Tech Stack

| Technology        |           Purpose      |

| Node.js           |      Backend runtime   |
| Express.js        |      Backend framework |
| PostgreSQL        |    Relational database |
| Prisma ORM        | Database access and management |
| Redis             | In-memory data store used for job queue infrastructure |
| BullMQ            | Job queueBullMQ for processing asynchronous tasks such as builds and deployments |
| Docker            | Running PostgreSQL locally |
| Git & GitHub      | Version control and repository management |

*Additional technologies will be introduced as development progresses.*

---

## 📁 Project Structure

```text
DeployMyProject/
│
├── server/
│   ├── prisma/
│   │   └── schema.prisma
│   │
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── services/
│   │   └── generated/
│   │
│   ├── .env
│   ├── .gitignore
│   └── package.json
│
├── README.md
└── .gitignore
```

*The structure will evolve as new features and frontend components are added.*

---

## ⚙️ Getting Started

Follow these instructions to run the backend locally.

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- [PostgreSQL](https://www.postgresql.org/) or [Docker](https://www.docker.com/)
- [Git](https://git-scm.com/)

### 1. Clone the repository

```bash
git clone https://github.com/pratikk12/DeployHub.git
```

Navigate into the project:

```bash
cd DeployHub
```

### 2. Set up the backend

```bash
cd server
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `server` directory.

```env
PORT=5000
DATABASE_URL="postgresql://USERNAME:PASSWORD@localhost:5432/deployhub?schema=public"
```

Replace `USERNAME` and `PASSWORD` with your PostgreSQL credentials.

### 4. Set up the database

Make sure your PostgreSQL database is running and that the database specified in `DATABASE_URL` exists.

Run Prisma migrations:

```bash
npx prisma migrate dev
```

Generate the Prisma Client if required:

```bash
npx prisma generate
```

### 5. Start the backend server

Run the development server using the development script configured in `server/package.json`:

```bash
npm run dev
```

The backend server will be available at:

```text
http://localhost:5000
```

---

## 🔌 API Functionality

The backend currently supports project management operations.

| Operation | Description |
|---|---|
| Create Project | Creates a new project |
| Get All Projects | Retrieves all projects |
| Get Project By ID | Retrieves a specific project |
| Update Project | Updates project name and repository URL |
| Delete Project | Deletes a project |

*Refer to the server routes and controllers for the current API endpoint definitions.*

---

## 🗺️ Development Roadmap

The project is being developed incrementally.

**Phase 1 — Backend Foundation**
- Set up Express.js server.
- Configure PostgreSQL with Docker.
- Integrate Prisma ORM.
- Implement project CRUD operations.

**Phase 2 — Authentication**
- Implement user registration and login.
- Secure API endpoints.
- Implement user-specific project access.

**Phase 3 — GitHub Integration**
- Integrate GitHub API.
- Allow users to connect repositories.
- Fetch repository information.

**Phase 4 — Deployment Engine**
- Build the deployment pipeline.
- Clone repositories.
- Install dependencies and build applications.
- Handle build failures and logs.

**Phase 5 — Frontend Dashboard**
- Build the user dashboard.
- Display projects and deployments.
- Provide deployment status and logs.

**Phase 6 — Production Deployment**
- Generate deployment URLs.
- Configure domain routing.
- Implement environment variables.
- Deploy the platform itself.

---

## 🎯 Project Goal

The main objective of DeployHub is to understand how modern cloud deployment platforms work internally.

Rather than simply using an existing deployment service, this project focuses on building the essential components behind one, including:

- Backend architecture and API design.
- Database design and relationships.
- Authentication and authorization.
- GitHub integration and webhooks.
- Automated build pipelines.
- Containerization and deployment infrastructure.
- Scalable application architecture.

---

## 🤝 Contributions

This project is currently being developed as a learning and engineering project. Suggestions, feedback, and contributions are welcome.

---

**Built while learning how modern deployment platforms work.**