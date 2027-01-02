---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 06010a1943b0112fd56810ee107f2f0aa356d99a8eb3a1365c697d3aca9e6571
title: Supported Configurations for Anypoint Platform PCE
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/private-cloud/latest/supported-cluster-config.md
canonical_url: https://docs.mulesoft.com/private-cloud/latest/supported-cluster-config
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d1de0908439156ed3c11a2966d66875d1ed2dd209b6ee799378f78e2a1cc71e1
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "4.3"
latest: true
---
---
product: Anypoint Platform Private Cloud Edition
version: 4.3
is-latest-version: true
---

# Supported Configurations for Anypoint Platform PCE

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

These are the supported configurations for Anypoint Platform Private Cloud (Anypoint Platform PCE).

## Anypoint Platform PCE 4.3 Architecture

The diagram illustrates MuleSoft’s planes (control plane and runtime plane) and their general
traffic flow within the Anypoint Platform PCE context:

![Anypoint Platform PCE 4.3 architecture, with the load balancer, Kubernetes worker and control-plane nodes, Mule runtimes, and external storage, SMTP, registry, NFS, and identity provider](/mulesoft/current/en-us/private-cloud/latest/_images/pce4.3-architecture-diagram.png)

Control plane:

- A subset of Anypoint Platform services is deployed to a supported Kubernetes distribution (RKE2,
  EKS-A, or OpenShift).

- This constitutes the MuleSoft Control Plane, a web-based management and administration tool for
  the lifecycle of MuleSoft integration apps and APIs.

- Starting with Anypoint Platform PCE v4.0, use a dedicated Kubernetes control plane to separate
  cluster management components from customer workloads.

Runtime plane:

- MuleSoft offers various runtime planes.

- Within the Anypoint Platform PCE context, use the Hybrid runtime plane to deploy and manage
  runtimes via the MuleSoft control plane.

## Mule Runtime Engine and Mule Applications

This table shows the recommended and maximum number of Mule instances and Mule applications that
Anypoint Platform PCE supports:

<table><colgroup><col> <col></colgroup><thead><tr><th>Description</th><th>Supported Capacity</th></tr></thead><tbody><tr><td><p>Maximum number of Mule instances per environment</p></td><td><p>500</p></td></tr><tr><td><p>Maximum number of Mule instances across all environments</p></td><td><p>4000</p></td></tr><tr><td><p>Maximum number of Mule instances per server group</p></td><td><p>20</p></td></tr><tr><td><p>Maximum Mule instances per cluster</p></td><td><p>8</p></td></tr><tr><td><p>Mule applications under management per environment (recommended)</p></td><td><p>Fewer than 200</p></td></tr><tr><td><p>Mule applications under management per environment (maximum)</p></td><td><p>500</p></td></tr><tr><td><p>Mule applications per Mule runtime engine (recommended)</p></td><td><p>Fewer than 25</p></td></tr><tr><td><p>Mule applications per Mule runtime engine (maximum)</p></td><td><p>100</p></td></tr><tr><td><p>Number of Mule applications</p></td><td><p>15000</p></td></tr><tr><td><p>Number of Mule application replicas. An application can run on multiple Mule instances in a server group or cluster.</p></td><td><p>30000</p></td></tr></tbody></table>

## APIs and API Manager

This table shows the maximum number of instances per API, number of client applications, applied
policies, and created contracts that Anypoint Platform PCE supports:

<table><colgroup><col> <col></colgroup><thead><tr><th>Description</th><th>Supported Capacity</th></tr></thead><tbody><tr><td><p>Maximum instances per API group</p></td><td><p>100</p></td></tr><tr><td><p>Client applications (per user)</p></td><td><p>5000</p></td></tr><tr><td><p>Client applications (per root organization)</p></td><td><p>10000</p></td></tr><tr><td><p>Maximum API instances managed per root organization</p></td><td><p>12000</p></td></tr><tr><td><p>Applied policies</p></td><td><p>36000</p></td></tr><tr><td><p>Created contracts</p></td><td><p>24000</p></td></tr></tbody></table>

## Access Management

This table shows the maximum number of business groups and number of Access Management users that
Anypoint Platform PCE supports:

<table><colgroup><col> <col></colgroup><thead><tr><th>Description</th><th>Supported Capacity</th></tr></thead><tbody><tr><td><p>Maximum number of supported business groups</p></td><td><p>75</p></td></tr><tr><td><p>Maximum number of users</p></td><td><p>10000</p></td></tr><tr><td><p>Maximum number of client providers</p></td><td><p>25</p></td></tr></tbody></table>

## Exchange

This table shows the maximum number of Anypoint Exchange (Exchange) assets and file size information
that Anypoint Platform PCE supports:

<table><colgroup><col> <col></colgroup><thead><tr><th>Description</th><th>Supported Capacity</th></tr></thead><tbody><tr><td><p>Maximum Exchange assets</p></td><td><p>60,000</p></td></tr><tr><td><p>Maximum file size when publishing asset through UI</p></td><td><p>5 MB</p></td></tr><tr><td><p>Maximum uncompressed file size</p></td><td><p>50 MB</p></td></tr><tr><td><p>Maximum file size when publishing asset through Maven</p></td><td><p>200 MB</p></td></tr><tr><td><p>Maximum number of dependencies for a single asset</p></td><td><p>100</p></td></tr><tr><td><p>Maximum icon size</p></td><td><p>2 MB</p></td></tr><tr><td><p>Maximum number of resources (attachments) per asset portal</p></td><td><p>100</p></td></tr><tr><td><p>Maximum resource size for attachments to the asset portal</p></td><td><p>2 MB</p></td></tr><tr><td><p>Maximum indexable asset content for RAML or asset portal</p></td><td><p>1 MB</p></td></tr><tr><td><p>Maximum number of categories per organization</p></td><td><p>500</p></td></tr><tr><td><p>Maximum number of custom configurations per organization</p></td><td><p>500</p></td></tr><tr><td><p>Maximum number of pages in a portal</p></td><td><p>50</p></td></tr><tr><td><p>Maximum length of page name</p></td><td><p>128 characters</p></td></tr><tr><td><p>Maximum review title length</p></td><td><p>30 characters</p></td></tr><tr><td><p>Maximum review text length</p></td><td><p>2048 characters</p></td></tr></tbody></table>

## API Designer and API Mocking Service

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Maximum number of projects</p></td><td><p>Limited by version control system</p></td></tr><tr><td><p>Maximum number of concurrent users</p></td><td><p>16</p></td></tr><tr><td><p>Maximum number of mocking service instances</p></td><td><p>One per API version</p></td></tr><tr><td><p>Maximum number of mocking service users</p></td><td><p>16</p></td></tr></tbody></table>

## See Also

- [Anypoint Platform PCE Overview](https://docs.mulesoft.com/private-cloud/latest/)
