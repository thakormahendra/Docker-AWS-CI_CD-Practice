# Docker-AWS-CI_CD-Practice

A hands-on DevOps practice repository documenting the end-to-end process of containerizing a Node.js backend API (`cohort-notes-api`), automating builds with CI/CD, and deploying to AWS.

## What This Project Covers
* **Containerization:** Multi-stage `node:24-alpine` Dockerfile (builder & runner stages) optimized for production using `npm ci --omit=dev`.
* **AWS ECR & IAM:** Storing Docker images in Amazon Elastic Container Registry with least-privilege IAM policies scoped to push and pull actions.
* **Cloud Deployment (ECS):** Running containerized workloads on Amazon ECS with environment variable management (`MONGO_URI`, `LOG_LEVEL`), port mapping (`3000`), security group rules, and auto-scaling task configurations.
* **CI/CD Automation:** Automating image builds, registry pushes, and deployments directly from GitHub using GitHub Actions and OIDC authentication.

## Tech Stack
* **Backend:** Node.js, MongoDB Atlas
* **Containerization:** Docker, Docker Desktop
* **Cloud:** AWS (ECR, ECS, IAM)
* **CI/CD:** GitHub Actions
