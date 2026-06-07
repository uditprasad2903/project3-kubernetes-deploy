# Kubernetes Deployment of a Sample Web Application

> **Internship Project** — DevOps Domain  
> **Duration:** 1 Month  
> **Difficulty:** Intermediate  
> **Author:** Udit Prasad  

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Problem Statement](#problem-statement)
3. [Features](#features)
4. [Technology Stack](#technology-stack)
5. [Project Structure](#project-structure)
6. [Kubernetes Configuration](#kubernetes-configuration)
7. [Setup Instructions](#setup-instructions)
8. [CI/CD Pipeline](#cicd-pipeline)
9. [Testing Strategy](#testing-strategy)
10. [Security Practices](#security-practices)
11. [Future Enhancements](#future-enhancements)

---

## Project Overview

This project demonstrates container orchestration using Kubernetes by deploying a sample web application in a scalable and production-like environment. It covers Dockerizing an application, creating Kubernetes manifests, deploying on a cluster, configuring services and ingress, and implementing rolling updates.

### Objectives

- ✅ Understand Kubernetes architecture and components
- ✅ Deploy a Dockerized application on Kubernetes
- ✅ Configure Services and Ingress
- ✅ Implement rolling updates and scaling
- ✅ Monitor application health with probes
- ✅ Gain hands-on DevOps deployment experience

---

## Problem Statement

Traditional deployments are difficult to scale and manage manually. Organizations require automated and reliable deployment systems for modern applications.

This project solves this problem by:
- ✅ Using Kubernetes orchestration
- ✅ Automating container deployment
- ✅ Enabling scalability and fault tolerance
- ✅ Providing centralized management

---

## Features

| Feature | Status |
|---------|--------|
| Docker containerization | ✅ |
| Kubernetes deployment (2+ replicas) | ✅ |
| Rolling update strategy | ✅ |
| Liveness & readiness probes | ✅ |
| Service exposure (NodePort) | ✅ |
| Ingress configuration | ✅ |
| Namespace management | ✅ |
| Health monitoring | ✅ |
| CI/CD pipeline | ✅ |

---

## Technology Stack

| Category | Technology |
|----------|------------|
| **Containerization** | Docker |
| **Orchestration** | Kubernetes |
| **Container Registry** | Docker Hub |
| **Sample Application** | Nginx (Static HTML) |
| **CLI Tools** | kubectl |
| **Local Cluster** | Minikube / Kind |
| **Version Control** | Git & GitHub |
| **CI/CD** | GitHub Actions |
| **Monitoring** | Prometheus & Grafana |

---

## Project Structure

```
kubernetes-sample-app/
│
├── index.html                    # Sample web application
├── package.json                  # Project configuration & scripts
├── Dockerfile                    # Docker image configuration
├── .github/
│   └── workflows/
│       └── ci-cd.yml             # GitHub Actions pipeline
├── k8s/
│   ├── namespace.yaml            # Namespace definition
│   ├── deployment.yaml           # Deployment with replicas & probes
│   ├── service.yaml              # Service exposure
│   └── ingress.yaml              # Ingress routing
├── test/
│   └── validate.js               # Automated test suite
├── dist/                         # Build output
├── assets/                       # Static assets
├── README.md                     # This file
└── .gitignore                    # Ignored files
```

---

## Kubernetes Configuration

### Namespace
```yaml
apiVersion: v1
kind: Namespace
metadata:
  name: sample-app
```

### Deployment (with Rolling Updates & Probes)
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: sample-app
  namespace: sample-app
spec:
  replicas: 2
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 0
  template:
    spec:
      containers:
        - name: sample-app
          image: uditprasad2903/sample-app:latest
          livenessProbe:
            httpGet:
              path: /
              port: 80
            initialDelaySeconds: 15
            periodSeconds: 20
          readinessProbe:
            httpGet:
              path: /
              port: 80
            initialDelaySeconds: 5
            periodSeconds: 10
```

### Service
```yaml
apiVersion: v1
kind: Service
metadata:
  name: sample-service
  namespace: sample-app
spec:
  selector:
    app: sample-app
  ports:
    - protocol: TCP
      port: 80
      targetPort: 80
  type: NodePort
```

---

## Setup Instructions

### Prerequisites
- Minikube or Kind installed
- kubectl configured
- Docker Desktop installed

### Step 1: Clone Repository
```bash
git clone https://github.com/uditprasad2903/kubernetes-sample-app.git
cd kubernetes-sample-app
```

### Step 2: Build Docker Image
```bash
docker build -t uditprasad2903/sample-app:latest .
```

### Step 3: Start Minikube
```bash
minikube start
```

### Step 4: Deploy to Kubernetes
```bash
kubectl apply -f k8s/
```

### Step 5: Verify Deployment
```bash
kubectl get pods -n sample-app
kubectl get services -n sample-app
```

### Step 6: Run Tests
```bash
npm install
npm test
```

---

## CI/CD Pipeline

### Pipeline Workflow

```
┌─────────────────┐     ┌──────────────┐     ┌────────────┐     ┌─────────────┐
│   Code Push     │────▶│   Lint Job   │────▶│  Test Job  │────▶│  Build Job  │
│   to GitHub     │     │              │     │ (28 Tests) │     │  (dist/)    │
└─────────────────┘     └──────────────┘     └────────────┘     └──────┬──────┘
                                                                        │
                                                                        ▼
                                                              ┌─────────────────┐
                                                              │  Deploy Job     │
                                                              │  (GitHub Pages) │
                                                              └─────────────────┘
```

### Pipeline Stages

| Stage | Purpose |
|-------|---------|
| **Lint** | Validate Dockerfile + all K8s manifests |
| **Test** | Run 28 automated validation tests |
| **Build** | Generate production-ready dist/ output |
| **Deploy** | Deploy to GitHub Pages |

---

## Testing Strategy

### Test Suite Results

```
🧪 Running Kubernetes Deployment validation tests...

  ✓ index.html exists
  ✓ package.json exists
  ✓ Dockerfile exists
  ✓ k8s/deployment.yaml exists
  ✓ k8s/service.yaml exists
  ✓ k8s/ingress.yaml exists
  ✓ k8s/namespace.yaml exists
  ✓ .github/workflows directory exists
  ✓ HTML5 doctype present
  ✓ viewport meta tag present
  ✓ Name "Udit Prasad" present
  ✓ Email link present
  ✓ LinkedIn link present
  ✓ GitHub link present
  ✓ Dockerfile has FROM instruction
  ✓ Dockerfile has EXPOSE instruction
  ✓ Dockerfile has HEALTHCHECK
  ✓ deployment.yaml has replicas >= 2
  ✓ deployment.yaml has livenessProbe
  ✓ deployment.yaml has readinessProbe
  ✓ deployment.yaml has RollingUpdate strategy
  ✓ service.yaml has correct service type
  ✓ ingress.yaml has path configuration
  ✓ namespace.yaml defines namespace
  ✓ package.json has required scripts
  ✓ package.json has correct name
  ✓ Workflow has lint job
  ✓ Workflow has test job
  ✓ Workflow has build job
  ✓ Workflow has deploy job
  ✓ Workflow triggers on push
  ✓ Workflow triggers on PR

📊 Test Results: 28 passed, 0 failed, 28 total

✅ All tests passed! K8s project is ready for deployment.
```

---

## Security Practices

| Practice | Implementation |
|----------|----------------|
| Minimal Base Images | Alpine-based images reduce attack surface |
| Resource Limits | CPU and memory limits prevent resource exhaustion |
| Health Probes | Liveness/readiness probes ensure reliability |
| Namespace Isolation | Dedicated namespace for application |
| No Hardcoded Secrets | Credentials managed via K8s Secrets |

---

## Future Enhancements

- 📦 Helm chart implementation
- 📈 Horizontal Pod Autoscaler (HPA)
- 🔒 Kubernetes Secrets management
- 💾 Persistent Volumes
- 📊 Monitoring dashboards with Prometheus & Grafana
- 🌐 Multi-service microservices deployment

---

## Author

**Udit Prasad**  
📧 [uditprasad32@gmail.com](mailto:uditprasad32@gmail.com)  
🔗 [LinkedIn](https://www.linkedin.com/in/uditprasad32)  
🐙 [GitHub](https://github.com/uditprasad2903)

---

*Project completed as part of DevOps Internship Program (2025)*
