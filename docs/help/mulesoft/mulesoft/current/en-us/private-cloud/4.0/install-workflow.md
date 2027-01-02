---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7761643dc44901fabf7a20bd7bf408e1c170201b197bfff69e344080df6eb9a4
title: Installing Anypoint Platform Private Cloud Edition (Anypoint Platform PCE)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/private-cloud/4.0/install-workflow.md
canonical_url: https://docs.mulesoft.com/private-cloud/4.0/install-workflow
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 606a207b72b64747b6893e4980278dcb100ad7721a92b82a6bde286da90488f0
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "4.0"
latest: false
---
---
product: Anypoint Platform Private Cloud Edition
version: 4.0
---

# Installing Anypoint Platform Private Cloud Edition (Anypoint Platform PCE)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The process to install Anypoint Platform Private Cloud Edition (Anypoint Platform PCE), consist of
the following steps:

1.  Setting up and verifying your infrastructure

2.  Performing a pre-installation verification

3.  Installing Anypoint Platform PCE

> [!NOTE] Contact MuleSoft Professional Services before performing the pre-installation verification
> and installation of Anypoint Platform PCE because they are involved in these processes.

> [!NOTE] To install Anypoint Platform PCE on OpenShift, see
> [Installing Anypoint Platform PCE on OpenShift](https://docs.mulesoft.com/private-cloud/4.0/install-openshift).

## Set Up and Verify your Infrastructure

Before you install Anypoint Platform PCE, ensure your infrastructure team installed and configured
correctly the infrastructure for your organization following the requirements as described in
[Anypoint Platform PCE Prerequisites](https://docs.mulesoft.com/private-cloud/4.0/install-checklist).

## Perform a Pre-installation Verification

To perform the pre-installation healthcheck verification for the Kubernetes (K8s) cluster, follow
these steps:

1.  Confirm your Kubernetes cluster version is 1.30.x or 1.29.x.

2.  Create an `input.yaml` file using the following template and update it with your environment
    details:

```json
    # Container Registry configuration to upload PCE images
containerRegistry:
 endpoint: "" # Container Registry Endpoint
 username: "" # Provide either Username/Password OR Certificate to authenticate with container registry
 password: ""
 certificate: "/etc/registry/certificate/ca.crt"
 subproject: "mulesoft" # Container registry subproject under which all the PCE images will be part of.
 tlsSkipVerify: True  # True or False.
# Configuration required to perform post installation setup for Anypoint platform
# All the fields in `postInstallConfiguration` are required.
postInstallConfiguration:
 platformDNS: ""
 fileSystemDNS: ""
 firstUserAccount:
   organizationName: 'Test Org'
   username: 'username'
   email: 'username@mulesoft.com'
   password: '<a-valid-password>'
 platformCertificate: /path/to/platform/certificate/cert.crt
 platformCertificateKey: path/to/platform/certificate/cert.key
# Storage class configuration for persistent data services
storageConfiguration:
 pceobjectstore:
   type: "persistentVolumeClaim"
   storageClass: "<storage-class-name>"
   controlPlaneSize: "10Gi" # Optional. Defaults to 10Gi
   volumeSize: "100Gi" # Optional. Defaults to 100Gi
   volumeIndexSize: "10Gi" # Optional. Defaults to 10Gi
 stolon:
   type: "persistentVolumeClaim"
   storageClass: "<storage-class-name>"
   size: "100Gi" # Optional. Defaults to 100Gi
# Configuration options for monitoring stack
monitoringAppConfiguration:
 monitoringStackEnabled: True # Defaults to True. Must be set to False for Openshift clusters.
 grafana:
    enabled: False  # Defaults to False. Set to True for OpenShift clusters.
```

3.  Obtain the `license.lic` file from the MuleSoft Professional Services team.

4.  Set the `KUBECONFIG` environment variable to the path to the `kubeconfig` file of the cluster.

5.  Verify that the cluster satisfies the prerequisites by running the following command against
    your `input.yaml` file and the `license.lic` file:

    `./pcectl pre-install-check --input-file/path/to/input.yaml --license-file /path/to/license.lic`

6.  For Anypoint Platform PCE workload to be scheduled on designated nodes, apply the following
    labels to all worker nodes:

    - `mulesoft-role=node`

    - `redis-role=node`

7.  Apply the following labels to any three worker nodes. These do not need to be the same three
    nodes:

    - `stolon-keeper=yes`

    - `pce-data-nodes=yes`

8.  (Optional) Apply taints to controlplane nodes to ensure that no Anypoint Platform PCE workload
    is scheduled on the control plane. This also affects any other workload your organization may
    want to run on control plane nodes. Consult with your Kubernetes cluster admin to perform this
    step:

    `mulesoft.pce/controlplane-node=true:NoSchedule`

## Install Anypoint Platform PCE

After your infrastructure is correctly set up and you performed a pre-installation verification,
MuleSoft Professional Services will assist you with the installation of Anypoint Platform PCE.

To install Anypoint Platform PCE, run this command:

`./pcectl install --input-file /path/to/input.yaml --license-file /path/to/license.lic`

## See Also

- [Anypoint Platform PCE Prerequisites](https://docs.mulesoft.com/private-cloud/4.0/install-checklist).
