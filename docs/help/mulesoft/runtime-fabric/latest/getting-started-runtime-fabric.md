---
product: Runtime Fabric
version: 3.0
is-latest-version: true
keywords: getting started, Anypoint Runtime Fabric, Kubernetes, Helm, Red Hat OpenShift, rtfctl, install, deploy, Anypoint Runtime Manager
---

# Getting Started with Anypoint Runtime Fabric

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Runtime Fabric deploys Mule applications and API proxies to a Kubernetes cluster that you
create and manage. If you are installing Runtime Fabric and deploying the first application, confirm
the account permissions and the cluster minimums. Then follow the path from a running cluster to a
verified deployment.

Getting started with Anypoint Runtime Fabric includes these tasks:

- Confirm the [account permissions](#before-you-begin) and the
  [cluster minimums](#cluster-requirements).

- [Choose an install method](#choose-install) for the Kubernetes distribution.

- [Configure the network](#configure-network), then
  [install Runtime Fabric](#install-runtime-fabric).

- [Associate an Anypoint Platform environment](#configure-runtime-fabric), set
  [ingress](#routing-options) or [OpenShift routes](#routing-options), and
  [deploy the first application](#deploy-app) with [Anypoint Runtime Manager](#deploy-app).

- [Verify cluster health](#verify-deployment) in Runtime Manager.

MuleSoft provides the Runtime Fabric agent and Mule runtime engine (Mule). The agent runs in your
cluster and creates the Kubernetes resources for each application. You provide the cluster, the
network, the ingress controller, and monitoring. [Anypoint Runtime Fabric Overview](./) describes
each responsibility.

Kubernetes cluster provisioning and configuration depend on the cloud provider and the platform.
Begin after the cluster is running. For cluster configuration, use your Kubernetes provider’s
documentation or the [Kubernetes documentation](https://kubernetes.io/docs/setup/).

## Before You Begin

Confirm these prerequisites before you install Anypoint Runtime Fabric:

- [Anypoint Platform Account](#account-access)

- [Access Management Permissions](#permissions)

- [Application or API Proxy to Deploy](#application-to-deploy)

Also confirm the [Cluster Requirements for Anypoint Runtime Fabric](#cluster-requirements), and open
the required ports and hostnames in
[Configuring Your Network to Support Runtime Fabric](install-self-managed-network-configuration).
Unsupported features are listed in
[Requirements and Limitations for Runtime Fabric](limitations-self).

### Anypoint Platform Account

You need an Anypoint Platform username and password for the organization where you register Runtime
Fabric. The same account can install Runtime Fabric and deploy applications, or a second account on
the deployment team can hold the deploy and view permissions.

### Access Management Permissions

Grant these permissions in [Access Management Overview](../../access-management/). An account with
access to Anypoint Access Management assigns them to other users. To install and manage Runtime
Fabric, the account needs **Organization Administrators** or **Manage Runtime Fabrics** on the
target environment.

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Permission</th><th>Where it is set</th><th>Who needs it</th><th>What it allows</th></tr></thead><tbody><tr><td><p><strong>Organization Administrators</strong></p></td><td><p>Organization</p></td><td><p>The account that installs and manages Runtime Fabric</p></td><td><p>Create and manage a Runtime Fabric</p></td></tr><tr><td><p><strong>Manage Runtime Fabrics</strong></p></td><td><p>Target environment</p></td><td><p>The account that installs and manages Runtime Fabric</p></td><td><p>Create and manage a Runtime Fabric in that environment</p></td></tr><tr><td><p><strong>Manage Runtime Fabrics</strong></p></td><td><p>Organization</p></td><td><p>The administrator who deletes a Runtime Fabric</p></td><td><p>Delete Runtime Fabric instances</p></td></tr><tr><td><p><strong>Exchange Contributors</strong></p></td><td><p>Anypoint Platform account</p></td><td><p>The install account, or a second account on the deployment team</p></td><td><p>Publish a Mule application to Anypoint Exchange so Runtime Manager can deploy it</p></td></tr><tr><td><p><strong>Read Applications</strong></p></td><td><p>Environment</p></td><td><p>The install account, or a second account on the deployment team</p></td><td><p>View applications in that environment</p></td></tr><tr><td><p><strong>Read Runtime Fabric</strong></p></td><td><p>Organization</p></td><td><p>The install account, or a second account on the deployment team</p></td><td><p>Query Runtime Fabric instances in the organization</p></td></tr></tbody></table>

To view applications deployed to Runtime Fabric on the Applications page, the account needs both
**Read Applications** on the environment and **Read Runtime Fabric** on the organization.

### Application or API Proxy to Deploy

Prepare a Mule application or an API proxy before you deploy. For a first deployment, deploy from
Anypoint Runtime Manager. After that deployment succeeds, deploy later applications with Anypoint
CLI or the Mule Maven plugin.

## Cluster Requirements for Anypoint Runtime Fabric

Anypoint Runtime Fabric requires a Kubernetes cluster that is already provisioned and operational.
Worker nodes must meet these requirements:

- x86-64 architecture

- A Linux operating system

- Virtual-machine nodes

ARM-based nodes aren’t supported. Serverless node types such as AWS Fargate aren’t supported.

Anypoint Runtime Fabric supports these distributions:

- Amazon Elastic Kubernetes Service (Amazon EKS)

- Amazon EKS Anywhere

- Microsoft Azure Kubernetes Service (AKS)

- Google Kubernetes Engine (GKE)

- Oracle Kubernetes Engine (OKE)

- Alibaba Cloud Container Service for Kubernetes (ACK)

- Rancher Kubernetes Engine (RKE)

- VMware Tanzu Kubernetes Grid

- Red Hat OpenShift

The Runtime Fabric agent runs on most Linux distributions. Test the agent, Mule, and Anypoint
Monitoring on the operating system you choose. Supported Kubernetes versions are listed in the
[Runtime Fabric Release Notes](runtime-fabric-release-notes).

The installation minimum is two nodes. Each node needs:

- 2 CPU cores

- 15 GiB of RAM

- 250 GiB of available disk

The node count and resource sizes are installation minimums, not production sizing. Add nodes and
resources to match the applications you plan to run.

- [Requirements and Limitations for Runtime Fabric](limitations-self)  
  Lists the requirements, limits, and unsupported features.

- [Scalability Benchmarks](rtf-scale)  
  Records tested scale limits.

## Choose an Install Method for Anypoint Runtime Fabric

Choose the install method from the Kubernetes distribution you already run. In the table, `rtfctl`
is the Runtime Fabric command-line tool.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Kubernetes environment</th><th>Install method</th><th>Procedure</th></tr></thead><tbody><tr><td><div><div><ul><li><p>Amazon Elastic Kubernetes Service (Amazon EKS)</p></li><li><p>Amazon EKS Anywhere</p></li><li><p>Microsoft Azure Kubernetes Service (AKS)</p></li><li><p>Google Kubernetes Engine (GKE)</p></li><li><p>Oracle Kubernetes Engine (OKE)</p></li></ul></div></div></td><td><div><div><ul><li><p>Helm</p></li><li><p><code>rtfctl</code></p></li></ul></div></div></td><td><div><div><ul><li><p><a href="install-helm">Installing Runtime Fabric Using Helm</a></p></li><li><p><a href="install-self-managed">Installing Runtime Fabric Using RTFCTL</a></p></li></ul></div></div></td></tr><tr><td><div><div><ul><li><p>Alibaba Cloud Container Service for Kubernetes (ACK)</p></li><li><p>Rancher Kubernetes Engine (RKE)</p></li><li><p>VMware Tanzu Kubernetes Grid</p></li></ul></div></div></td><td><p>Helm</p></td><td><p><a href="install-helm">Installing Runtime Fabric Using Helm</a></p></td></tr><tr><td><div><div><ul><li><p>Red Hat OpenShift Service on AWS (ROSA)</p></li><li><p>Azure Red Hat OpenShift</p></li><li><p>OpenShift Dedicated</p></li><li><p>Self-managed Red Hat OpenShift</p></li><li><p>IBM OpenShift offerings</p></li></ul></div></div></td><td><div><div><ul><li><p>Operator</p></li><li><p>Helm</p></li></ul></div></div></td><td><div><div><ul><li><p><a href="install-openshift">Installing Runtime Fabric on OpenShift</a></p></li><li><p><a href="install-helm">Installing Runtime Fabric Using Helm</a> for the IBM OpenShift offerings. Helm lifecycle management applies to those offerings.</p></li><li><p>Set OpenShift routes in <a href="#configure-runtime-fabric">Step 4: Configure Anypoint Runtime Fabric</a>.</p></li></ul></div></div></td></tr><tr><td><p>Kubernetes cluster with more than one Runtime Fabric</p></td><td><p>Additional Runtime Fabric</p></td><td><div><div><ul><li><p>Runtime Fabric agent 2.2.5 or later</p></li><li><p><a href="install-multiple-instances">Installing Multiple Instances of Runtime Fabric on a Single Cluster</a></p></li></ul></div></div></td></tr><tr><td><p>OpenShift cluster with more than one Runtime Fabric</p></td><td><p>Additional Runtime Fabric</p></td><td><div><div><ul><li><p>Runtime Fabric agent 2.2.5 or later</p></li><li><p><a href="install-multiple-instances-openshift">Installing Multiple Instances of Runtime Fabric on a Single OpenShift Cluster</a></p></li></ul></div></div></td></tr></tbody></table>

## Step 1: Prepare the Kubernetes Cluster

Prepare the Kubernetes cluster before you install Anypoint Runtime Fabric. Worker nodes are x86-64
Linux virtual machines. Use at least two nodes, and give each node 2 CPU cores, 15 GiB of RAM, and
250 GiB of disk. [Cluster Requirements for Anypoint Runtime Fabric](#cluster-requirements) lists the
supported distributions and the installation minimums.

Cluster creation steps depend on the Kubernetes vendor. Follow that vendor’s practices for
availability.

- [Preparing Your VM/Bare Metal Cluster for Runtime Fabric Installation](index-vm-bare-metal)  
  Place Kubernetes on virtual machines or bare metal. Then choose an install method in
  [Choose an Install Method for Anypoint Runtime Fabric](#choose-install).

- [Runtime Fabric Release Notes](runtime-fabric-release-notes)  
  Confirm the Kubernetes version before you configure the network in
  [Step 2: Configure the Network](#configure-network).

- [Runtime Fabric Core Software Kubernetes Permissions](rtf-permissions)  
  Review the Kubernetes roles. On a Helm install, those roles are part of the Helm chart and are
  applied during installation. You don’t create the roles during cluster preparation.

## Step 2: Configure the Network

Configure ports, hostnames, proxies, and certificates before you install the Anypoint Runtime Fabric
agent. The agent opens an outbound mutual TLS connection to the Anypoint Platform control plane at
startup. That connection uses the ports and hostnames in the network configuration.

Include the certificates that the network configuration and ingress use.

Allow this traffic:

- Inbound TCP port 443 to the ingress controller, so API clients can reach applications

- Outbound TCP port 443 from every node to the internet, for Anypoint Platform management, API
  Manager, analytics, and application file retrieval

- Traffic between pods and services inside the cluster

[Configuring Your Network to Support Runtime Fabric](install-self-managed-network-configuration)
lists every required port and hostname, including extra Anypoint Platform endpoints. Complete that
configuration before [Step 3: Install Anypoint Runtime Fabric](#install-runtime-fabric).

Helm, the OpenShift operator, and `rtfctl` all use that same network configuration. Proxy and NAT
settings are part of the network task, not a separate install path.

If you plan to use Persistence Gateway later, the cluster also needs a path to a Postgres-compliant
database. Persistence Gateway stores and shares application data across replicas and restarts. That
database isn’t required for the first deployment.

## Step 3: Install Anypoint Runtime Fabric

Install Anypoint Runtime Fabric with the method in
[Choose an Install Method for Anypoint Runtime Fabric](#choose-install): Helm or `rtfctl` on Amazon
EKS, Amazon EKS Anywhere, AKS, GKE, and OKE; Helm on ACK, RKE, and VMware Tanzu Kubernetes Grid; the
operator on Red Hat OpenShift; and Helm on the IBM OpenShift offerings.

Each procedure creates the Runtime Fabric in Anypoint Runtime Manager, prepares a namespace and a
Docker pull secret, and installs the agent into the cluster. The namespace is the Kubernetes
namespace where the agent runs. The Docker pull secret is the credential the cluster uses to pull
the agent image.

Helm 3 or later is required for a Helm install. You need permission on the cluster to create the
namespace and the agent resources. After the agent is running, continue to
[Step 4: Configure Anypoint Runtime Fabric](#configure-runtime-fabric). To deploy an application,
associate an environment with the Runtime Fabric first.

## Step 4: Configure Anypoint Runtime Fabric

Configure Anypoint Runtime Fabric after the agent is installed and before you deploy an application.

Complete these tasks before the first deployment:

- [Associating Business Groups and Environments to Runtime Fabric](associate-environments)  
  Associate the Runtime Fabric with the Anypoint Platform environment where the application runs.
  Runtime Manager doesn’t offer that Runtime Fabric as a deployment target until the association
  exists.

- Set a URL for the application with one of these routing options:

  - [Configuring Ingress in Runtime Fabric](configure-ingress)  
    Use a dedicated ingress for each application.

  - [Configuring Red Hat OpenShift Routes in Runtime Fabric](configure-openshift-routes)  
    On Red Hat OpenShift, use OpenShift routes instead of a generic ingress resource.

Configure a proxy when the cluster reaches Anypoint Platform through a proxy. See
[Configuring Proxies on Runtime Fabric](manage-proxy-self).

After the first deployment, add Persistence Gateway, horizontal pod autoscaling, and the remaining
tasks in [Configuring Runtime Fabric](configuring-runtime-fabric). Persistence Gateway and
horizontal pod autoscaling are optional for a first deployment.

## Step 5: Deploy a Mule Application to Anypoint Runtime Fabric

Deploy the first Mule application to Anypoint Runtime Fabric from Anypoint Runtime Manager. Runtime
Manager is the recommended path for a first deployment because Runtime Manager shows the target, the
endpoint, and the replica count in one flow.

[Deploying Mule Apps to Runtime Fabric Using Runtime Manager](deploy-to-runtime-fabric) selects the
application, selects the Runtime Fabric target, sets a public endpoint, sets replication, and
deploys.

Deploy a production application to a different Runtime Fabric instance from non-production
applications. During deployment, the agent assigns a namespace for the environment and creates the
Kubernetes deployment, services, and ingress. [Anypoint Runtime Fabric Overview](./) describes that
sequence.

After the first deployment works, deploy later applications with either tool:

- [Deploying Mule Apps to Runtime Fabric Using Anypoint CLI](deploy-to-rtf-cli)

- [Deploying Mule Apps to Runtime Fabric using Maven (Mule 4)](deploy-maven-4.x)

To deploy an API proxy instead of a Mule application, see
[Deploying API Proxies to Runtime Fabric](proxy-deploy-runtime-fabric).

## Step 6: Verify the Runtime Fabric Deployment

Verify the Anypoint Runtime Fabric deployment in Anypoint Runtime Manager after the application
status is running. Open the Runtime Fabric, and then open Health Details.

Health Details reports whether the cluster meets the requirements for a production environment, for
a development environment, or for neither environment. A status of `Not supported` means the cluster
doesn’t meet the minimum requirements for a production environment or for a development environment.

- [Viewing Runtime Fabric Health Details](view-health)  
  Review whether the cluster meets production or development requirements.

- [Deployment Status Messages for Runtime Fabric](deployment-status-messages)  
  Review the status shown for a deployment.

- [Troubleshooting Runtime Fabric](troubleshoot-runtime-fabric)  
  Troubleshoot the deployment when the application isn’t running.

## Next Steps After the First Deployment

After the first Anypoint Runtime Fabric deployment is verified, harden the installation, monitor
applications, and plan for production recovery. Keep the agent current. Upgrades deliver security
updates for Runtime Fabric core software and for the Mule images.

Hardening, monitoring, high availability, and upgrades aren’t required to finish the first
deployment. Complete them before production use.
[Setting Up Runtime Fabric](setting-up-runtime-fabric) collects install, configure, upgrade, and
uninstall tasks.

- [Hardening Runtime Fabric](hardening-runtime-fabric)  
  Covers security architecture, authorized namespaces, FIPS 140-2, and Kubernetes permissions.

- [Monitoring Applications Deployed to Runtime Fabric](manage-monitor-applications)  
  Covers Anypoint Monitoring and external telemetry.

- [Runtime Fabric High Availability and Disaster Recovery](rtf-ha-dr)  
  Covers production resilience for the cluster.

- [Upgrading Runtime Fabric](upgrade-index)  
  Covers upgrades with Helm, `rtfctl`, or the OpenShift operator.

## See Also

- [Anypoint Runtime Fabric Overview](./)
