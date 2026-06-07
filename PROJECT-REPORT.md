# Project Report: Kubernetes Deployment of a Sample Web Application

---

**Student Name:** Udit Prasad  
**Email:** uditprasad32@gmail.com  
**LinkedIn:** https://www.linkedin.com/in/uditprasad32  
**GitHub:** https://github.com/uditprasad2903  
**Internship Domain:** DevOps / Cloud Computing / Container Orchestration  
**Internship Duration:** 1 Month  
**Project Type:** Hands-on Internship Project  
**Difficulty Level:** Intermediate  

---

## 1. Executive Summary

This report documents the design, development, and deployment of a Kubernetes-based container orchestration project. The project demonstrates how modern applications are deployed and managed using Kubernetes, covering Docker containerization, deployment manifests, service exposure, ingress configuration, health monitoring, and automated CI/CD pipelines.

---

## 2. Problem Analysis

### Current Challenges

1. **Manual Scaling** — Difficult to scale applications manually
2. **No Fault Tolerance** — Single point of failure in traditional deployments
3. **Complex Management** — Managing multiple containers across servers
4. **No Rolling Updates** — Downtime during deployments
5. **Poor Health Monitoring** — No automated failure detection

### How This Project Solves These Problems

| Problem | Solution |
|---------|----------|
| Manual scaling | Kubernetes horizontal scaling with replicas |
| No fault tolerance | Automatic pod restart and multi-replica deployment |
| Complex management | Declarative YAML configuration |
| No rolling updates | RollingUpdate strategy with zero downtime |
| Poor health monitoring | Liveness & readiness probes |

---

## 3. Project Objectives

1. ✅ Understand Kubernetes architecture and components
2. ✅ Deploy a Dockerized application on Kubernetes
3. ✅ Configure Kubernetes Services and Ingress
4. ✅ Implement rolling updates and scaling
5. ✅ Monitor application health with probes
6. ✅ Integrate CI/CD pipeline with GitHub Actions
7. ✅ Prepare comprehensive documentation

---

## 4. Technology Stack

| Category | Technology | Purpose |
|----------|------------|---------|
| **Containerization** | Docker | Application packaging |
| **Orchestration** | Kubernetes | Container management |
| **Local Cluster** | Minikube | Local K8s environment |
| **CLI Tools** | kubectl | Cluster management |
| **Web Server** | Nginx | Static page serving |
| **Version Control** | Git & GitHub | Source code management |
| **CI/CD** | GitHub Actions | Pipeline automation |
| **Monitoring** | Prometheus & Grafana | Metrics & dashboards |

---

## 5. System Architecture

```
                    ┌──────────────┐
                    │    Users     │
                    │   Request    │
                    └──────┬───────┘
                           ▼
                    ┌──────────────┐
                    │  Ingress     │
                    │  Controller  │
                    └──────┬───────┘
                           ▼
                    ┌──────────────┐
                    │   Service    │
                    │  (NodePort)  │
                    └──────┬───────┘
                           ▼
              ┌────────────┴────────────┐
              ▼                         ▼
    ┌──────────────────┐     ┌──────────────────┐
    │  Pod Replica 1   │     │  Pod Replica 2   │
    │  Docker Container│     │  Docker Container│
    │   Nginx Server   │     │   Nginx Server   │
    └──────────────────┘     └──────────────────┘
```

---

## 6. Implementation Details

### Phase 1: Kubernetes Fundamentals (Week 1)
- Installed Minikube, configured kubectl
- Understood pods, deployments, services, namespaces
- Created namespace definition for application isolation

### Phase 2: Containerization (Week 2)
- Built Docker image with Nginx base (Alpine)
- Added HEALTHCHECK for container monitoring
- Pushed image to Docker Hub
- Created deployment.yaml with 2 replicas, RollingUpdate strategy

### Phase 3: Services & Scaling (Week 3)
- Configured NodePort Service for external access
- Set up Ingress for traffic routing
- Added liveness and readiness probes
- Demonstrated horizontal scaling with kubectl scale

### Phase 4: CI/CD & Documentation (Week 4)
- Integrated GitHub Actions for automated builds
- Created 28 automated validation tests
- Prepared comprehensive documentation
- Finalized project for submission

---

## 7. Kubernetes Manifests

### Deployment
- **Replicas:** 2 (for high availability)
- **Strategy:** RollingUpdate (maxSurge: 1, maxUnavailable: 0)
- **Health Probes:** Liveness (HTTP GET /, 15s delay, 20s period) + Readiness (HTTP GET /, 5s delay, 10s period)
- **Resource Limits:** CPU 250m, Memory 256Mi

### Service
- **Type:** NodePort
- **Port Mapping:** 80 → 80
- **Selector:** app=sample-app

### Ingress
- **Host:** sample-app.local
- **Path:** / (Prefix)
- **Backend:** sample-service:80

---

## 8. Testing Results

### Automated Test Suite: 28/28 passed

| Category | Tests | Status |
|----------|-------|--------|
| Structure Tests | 8 | ✅ All Pass |
| HTML Content Tests | 6 | ✅ All Pass |
| Dockerfile Tests | 3 | ✅ All Pass |
| K8s Manifest Tests | 7 | ✅ All Pass |
| Package.json Tests | 2 | ✅ All Pass |
| CI/CD Workflow Tests | 6 | ✅ All Pass |

---

## 9. Challenges Faced

### Challenge 1: Health Probe Configuration
- **Issue:** Pods marked as NotReady due to incorrect probe paths
- **Solution:** Configured HTTP GET probes with correct paths and timing

### Challenge 2: Rolling Updates
- **Issue:** Application downtime during updates
- **Solution:** Implemented RollingUpdate with maxUnavailable: 0

### Challenge 3: Service Discovery
- **Issue:** Pods unable to communicate with each other
- **Solution:** Used Kubernetes Service with proper label selectors

---

## 10. Learning Outcomes

### Technical Skills
- ✅ Kubernetes architecture understanding
- ✅ Docker containerization for K8s
- ✅ Deployment manifest creation
- ✅ Service and Ingress configuration
- ✅ Health probe implementation
- ✅ Rolling update management
- ✅ CI/CD with GitHub Actions

### Soft Skills
- ✅ Problem-solving through debugging
- ✅ Documentation and report writing
- ✅ Time management across milestones
- ✅ Self-learning and research

---

## 11. Conclusion

This project successfully demonstrates Kubernetes deployment of a sample web application with production-grade configuration including rolling updates, health probes, service discovery, and ingress routing. The project provides practical experience in container orchestration and modern DevOps workflows.

---

## 12. Submission Checklist

| Item | Status |
|------|--------|
| Source Code | ✅ |
| Dockerfile | ✅ |
| Kubernetes YAML Files (4) | ✅ |
| GitHub Repository Link | ✅ |
| README Documentation | ✅ |
| Project Report (this document) | ✅ |
| GitHub Actions Pipeline | ✅ |
| Automated Tests (28) | ✅ |

---

**Prepared by:** Udit Prasad  
**Date:** June 2025  
**Email:** uditprasad32@gmail.com  
**LinkedIn:** https://www.linkedin.com/in/uditprasad32  
**GitHub:** https://github.com/uditprasad2903
