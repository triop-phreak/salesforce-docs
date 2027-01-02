---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fe794c3a5b29d57904024c8f55aba623c7f63014fe6016eeb144a50deae922b1
title: Tableau Server and Helm Chart
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/server-in-container_helm-chart.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/server-in-container_helm-chart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 73ea093f8ea5dc8c2dc3a72eef3c4512a65d3430e3aac2fa43106a0c8390f0fc
description: "Important: This documentation assumes a knowledge of Helm and Helm charts and does not attempt to provide detailed, prescriptive examples"
---
[Skip to main content](#main-content)

# Tableau Server Helm Chart – Overview

**Important**: This documentation assumes a knowledge of Helm and Helm charts and does not attempt to provide detailed, prescriptive examples. It is designed for customers who are familiar with both Tableau Server and Helm and Helm charts.

## Introduction

The Tableau Server Helm Chart enables you to deploy and manage Tableau Server on Kubernetes clusters using Helm, the package manager for Kubernetes. This Helm chart packages all the Kubernetes resources required to run Tableau Server in a containerised environment, providing a declarative and repeatable deployment process.

## What is Helm?

Helm is a package manager for Kubernetes that simplifies the deployment and management of applications. Helm uses charts, which are packages of pre-configured Kubernetes resources. A Helm chart for Tableau Server bundles all necessary components including:

- Deployments and StatefulSets
- Services and Ingress configurations
- ConfigMaps and Secrets
- PersistentVolumeClaims for data storage
- RBAC policies and ServiceAccounts

## Architecture

### Components

The Tableau Server Helm Chart deploys the following main components:

#### Tableau Server Container

- Runs a complete Tableau Server instance inside a Linux container
- Image based on UBI 9 (UBI 8 for version 2026.2 and earlier) with `supervisord` managing processes
- Automatically initialises and starts Tableau Server on container startup

#### Kubernetes Resources

- **StatefulSet**: Manages Tableau Server pods with stable network identities
- **PersistentVolumeClaim**: Provides persistent storage for Tableau data at `/var/opt/tableau`
- **Service**: Exposes Tableau Server within the cluster
- **Ingress** (optional): Provides external access to Tableau Server
- **ConfigMap**: Stores non-sensitive configuration
- **Secret**: Stores sensitive data like licences and passwords

### Deployment Topology

#### Single-Node Deployment

- One Tableau Server pod with all processes on a single node
- Suitable for development, testing and small production workloads
- Simplest configuration with minimal resource requirements

#### Multi-Node Deployment

- Multiple Tableau Server pods distributed across nodes
- Shared network storage for bootstrap coordination
- Higher availability and scalability for production workloads
- Requires additional configuration for node coordination

### Security Considerations

- **Secrets Management**: Always use Kubernetes secrets for sensitive data in production
- **Network Policies**: Consider implementing network policies to restrict pod communication
- **RBAC**: The chart creates a service account; configure RBAC as needed
- **Image Security**: Use trusted container images and scan for vulnerabilities
- **TLS/SSL**: Enable TLS for ingress in production environments

## Benefits of Using Helm

### Simplified Deployment

- Install Tableau Server with a single `helm install` command
- Declarative configuration through values files
- Version-controlled infrastructure as code

### Easy Updates and Rollbacks

- Upgrade Tableau Server versions with `helm upgrade`
- Roll back to previous versions if issues occur
- Track deployment history

### Consistent Environments

- Same chart deploys to dev, staging and production
- Environment-specific customisation through values files
- Reduced configuration drift

### Built-in Best Practices

- Pre-configured resource requests and limits
- Health checks and readiness probes
- Security contexts and RBAC policies

## Supported Platforms

### Kubernetes Distributions

- Self-managed Kubernetes clusters (1.19+)
- Amazon EKS (Elastic Kubernetes Service)
- Azure AKS (Azure Kubernetes Service)
- Google GKE (Google Kubernetes Engine)
- Red Hat OpenShift

### Production Requirements

- Kubernetes 1.19 or later
- Helm 3.x
- Persistent storage provisioner (for PersistentVolumes)
- LoadBalancer or Ingress controller (for external access)
- Minimum 16 GB RAM and 4 CPU cores per node (8 CPU cores recommended – see [Minimum Hardware Requirements and Recommendations for Tableau Server](https://help.tableau.com/current/server-linux/en-gb/server_hardware_min.htm#OS_requirements))

## Limitations

While the Helm chart provides many benefits, be aware of the following:

- Each pod runs a complete Tableau Server instance, not individual microservices.
- Container restart requires re-initialisation of processes (but not data).
- Horizontal pod autoscaling is not supported due to Tableau Server’s architecture.
- Multi-node deployments require shared network storage for coordination.
- Some advanced Tableau Server configurations may require custom init scripts.

## Getting Started

To get started with the Tableau Server Helm Chart, see [Tableau Server Helm Chart – Prerequisites](https://help.tableau.com/current/server-linux/en-gb/server-helm-prerequisites.htm).

For deployment examples, see [Tableau Server Helm Chart – Deploy](https://help.tableau.com/current/server-linux/en-gb/server-helm-deploy.htm).

For troubleshooting guidance, see [Tableau Server Helm Chart – Troubleshooting](https://help.tableau.com/current/server-linux/en-gb/server-helm-troubleshooting.htm).

## Additional Resources

- [Tableau Server System Requirements](https://help.tableau.com/current/server-linux/en-gb/requ.htm)
- [Tableau Server in Kubernetes GitHub Repository](https://github.com/tableau/tableau-server-in-kubernetes)
- [Helm Documentation](https://helm.sh/docs/)
- [Kubernetes Documentation](https://kubernetes.io/docs/)

## Other articles in this section