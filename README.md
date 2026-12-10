# Node.js CI/CD Pipeline (`nodejs-demo-app`)

Automated CI/CD pipeline built using **GitHub Actions**, **Node.js**, **Docker**, and **Docker Hub**.

## What This Project Does
- Runs a simple Node.js HTTP server (`app.js`) on port `3000`.
- Verifies the app with an automated test (`test.js`) using `npm test`.
- Packages the application into a Docker container using `Dockerfile`.
- Automatically builds and pushes the Docker image to Docker Hub (`devanshur27/nodejs-demo-app`) on every push to `main`.

## Pipeline Flow (`.github/workflows/main.yml`)
1. **Test (`test`):** Checks out the code, sets up Node.js 20, runs `npm install`, and executes `npm test`.
2. **Build & Push (`build-and-push`):** Runs after tests pass, logs in to Docker Hub using repository secrets, builds the image, and pushes `:latest` and commit SHA tags.

## Files
- `app.js` — Node.js web server
- `test.js` — Automated endpoint test
- `package.json` — Project metadata and scripts (`start`, `test`)
- `Dockerfile` & `.dockerignore` — Docker image configuration
- `.github/workflows/main.yml` — GitHub Actions CI/CD workflow
- `README.md` — Project documentation
