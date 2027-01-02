---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5a57107b978a203f11f11348fa14eb73286e6108f03ca90607b75d471a863579
title: Supported Configurations for Anypoint Platform PCE
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/private-cloud/4.0/supported-cluster-config.md
canonical_url: https://docs.mulesoft.com/private-cloud/4.0/supported-cluster-config
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 543bcde95fb888ce37b73c7ebdce90273079783ef880c1b3753ddaeb61118f9d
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

# Supported Configurations for Anypoint Platform PCE

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

To ensure platform performance, stability, and high availability, Anypoint Platform Private Cloud
Edition (Anypoint Platform PCE) supports two network configurations in Kubernetes (K8s) nodes:
4-node and 7-node.

## Anypoint Platform PCE 4.0 Architecture

The diagram illustrates MuleSoft’s planes (control plane and runtime plane) and their general
traffic flow within the Anypoint Platform PCE context:

![](/mulesoft/current/en-us/private-cloud/4.0/_images/pce4-diagram-architecture.png)

Control plane:

- A subset of Anypoint services is deployed in Kubernetes (customer’s choice - Anypoint Platform PCE
  v 4.0 supports RKE2, EKS-A, OpenShift).

- This constitutes the MuleSoft Control Plane, a web-based management and administration tool for
  the lifecycle of MuleSoft integration apps and APIs.

- Starting with Anypoint Platform PCE v4.0, use a dedicated Kubernetes control plane to separate
  cluster management components from customer workloads.

Runtime plane:

- MuleSoft offers various runtime planes

- Within Anypoint Platform PCE context, the test uses the Hybrid runtime plane to deploy and manage
  runtimes via the MuleSoft control plane.

The following recommendations and limits are based on these resources: \* A small (4-node)
environment consisting of 4 K8s worker nodes of 8 cores and 32GB RAM and 3 dedicated K8s control
plane nodes, or \* A large (7-node) environment consisting of 7 K8s worker nodes of 8 cores and 32GB
RAM and 3 dedicated K8s control plane nodes

## Mule Runtime Engine and Mule Applications

The following table shows the recommended and maximum number of Mule instances and Mule applications
that Anypoint Platform PCE supports:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Description</th><th>Small cluster 4-node Configuration</th><th>Large cluster 7-node Configuration</th></tr></thead><tbody><tr><td><p>Maximum number of Mule instances per environment</p></td><td><p>500</p></td><td><p>500</p></td></tr><tr><td><p>Maximum number of Mule instances across all environments</p></td><td><p>1500</p></td><td><p>3000</p></td></tr><tr><td><p>Maximum number of Mule instances per server group</p></td><td><p>20</p></td><td><p>20</p></td></tr><tr><td><p>Maximum Mule instances per cluster</p></td><td><p>8</p></td><td><p>8</p></td></tr><tr><td><p>Mule applications under management per environment (recommended)</p></td><td><p>Under 200</p></td><td><p>Around 200</p></td></tr><tr><td><p>Mule applications under management per environment (maximum)</p></td><td><p>500</p></td><td><p>500</p></td></tr><tr><td><p>Mule applications per Mule runtime engine (recommended)</p></td><td><p>Fewer than 25</p></td><td><p>Fewer than 25</p></td></tr><tr><td><p>Mule applications per Mule runtime engine (maximum)</p></td><td><p>100</p></td><td><p>150</p></td></tr><tr><td><p>Number of Mule applications</p></td><td><p>6000</p></td><td><p>12000</p></td></tr><tr><td><p>Number of Mule application replicas. An application can run on multiple Mule instances in a server group or cluster.</p></td><td><p>12000</p></td><td><p>24000</p></td></tr></tbody></table>

## APIs and API Manager

The following table show the maximum instances per API, number of client applications, applied
policies and created contracts that Anypoint Platform PCE supports:

<table><colgroup><col> <col> <col></colgroup><tbody><tr><td><p>Description</p></td><td><p>Small cluster 4-node Configuration</p></td><td><p>Large cluster 7-node Configuration</p></td></tr><tr><td><p>Maximum instances per API group</p></td><td><p>100</p></td><td><p>100</p></td></tr><tr><td><p>Client applications (per user)</p></td><td><p>5000</p></td><td><p>5000</p></td></tr><tr><td><p>Client applications (per root organization)</p></td><td><p>10000</p></td><td><p>10000</p></td></tr><tr><td><p>Maximum API instances manager per root organization</p></td><td><p>6000</p></td><td><p>12000</p></td></tr><tr><td><p>Applied policies</p></td><td><p>18000</p></td><td><p>36000</p></td></tr><tr><td><p>Created contracts</p></td><td><p>12000</p></td><td><p>24000</p></td></tr></tbody></table>

## Access Management

The following table show the maximum number of business groups and number of users of Access
Management that Anypoint Platform PCE supports:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Description</th><th>Small cluster 4-node Configuration</th><th>Large cluster 7-node Configuration</th></tr></thead><tbody><tr><td><p>Maximum number of supported business groups</p></td><td><p>75</p></td><td><p>N/A</p></td></tr><tr><td><p>Maximum number of users</p></td><td><p>10000</p></td><td><p>N/A</p></td></tr></tbody></table>

See the Access Management documentation for more information on
[identity management and supported providers](https://docs.mulesoft.com/access-management/external-identity).

## Exchange

The following table show the maximum number of exchange assets and file size information that
Anypoint Platform PCE supports:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Description</th><th>Small cluster 4-node Configuration</th><th>Large cluster 7-node Configuration</th></tr></thead><tbody><tr><td><p>Maximum Exchange assets</p></td><td><p>60,000</p></td><td><p>60,000</p></td></tr><tr><td><p>Maximum file size when publishing asset through UI</p></td><td><p>5 MB</p></td><td><p>5 MB</p></td></tr><tr><td><p>Maximum uncompressed file size</p></td><td><p>50 MB</p></td><td><p>50 MB</p></td></tr><tr><td><p>Maximum file size when publishing asset through Maven</p></td><td><p>200 MB</p></td><td><p>200</p></td></tr><tr><td><p>Maximum number of dependencies for a single asset</p></td><td><p>100</p></td><td><p>100</p></td></tr><tr><td><p>Maximum icon size</p></td><td><p>2 MB</p></td><td><p>2 MB</p></td></tr><tr><td><p>Maximum number of resources (attachments) per asset portal</p></td><td><p>100</p></td><td><p>100</p></td></tr><tr><td><p>Maximum resource size for attachments to the asset portal</p></td><td><p>2 MB</p></td><td><p>2 MB</p></td></tr><tr><td><p>Maximum indexable asset content for RAML or asset portal</p></td><td><p>1 MB</p></td><td><p>1 MB</p></td></tr><tr><td><p>Maximum number of categories per organization</p></td><td><p>500</p></td><td><p>500</p></td></tr><tr><td><p>Maximum number of custom configurations per organization</p></td><td><p>500</p></td><td><p>500</p></td></tr><tr><td><p>Maximum number of pages in a portal</p></td><td><p>50</p></td><td><p>50</p></td></tr><tr><td><p>Maximum length of page name</p></td><td><p>128 characters</p></td><td><p>128 characters</p></td></tr><tr><td><p>Maximum review title length</p></td><td><p>30 characters</p></td><td><p>30 characters</p></td></tr><tr><td><p>Maximum review text length</p></td><td><p>2048 characters</p></td><td><p>2048 characters</p></td></tr></tbody></table>

## API Designer and API Mocking Service

The following apply to both 4-node and 7-node configurations.

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Maximum number of projects</p></td><td><p>Limited by version control system</p></td></tr><tr><td><p>Maximum number of concurrent users</p></td><td><p>16</p></td></tr><tr><td><p>Maximum number of mocking service instances</p></td><td><p>One per API version</p></td></tr><tr><td><p>Maximum number of mocking service users</p></td><td><p>16</p></td></tr></tbody></table>

## See Also

- [Anypoint Platform PCE Overview](https://docs.mulesoft.com/private-cloud/4.0/)
