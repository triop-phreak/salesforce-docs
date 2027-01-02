---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 487526101caa24147ff9af285ab62c2089a0ea25d7b6f1f3ee54e5f899d98659
title: Anypoint Platform Hosting Overview
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/hosting-home/index.md
canonical_url: https://docs.mulesoft.com/hosting-home/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ab8cf1134ae6002fe9882f2b98af77418665221a53cc1cc31a0879787080cb65
description: MuleSoft Documentation Site
products:
  - Hosting Options
latest: true
---
---
product: Hosting Options
---

# Anypoint Platform Hosting Overview

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Host the Anypoint Platform control plane and runtime plane in different locations to meet your
security, data privacy, and compliance requirements. Choose from MuleSoft-managed cloud options or
self-hosted environments to control where your data is stored and processed. The control plane
location, runtime hosting option, and runtime region are independent choices.

## Control Plane and Runtime Plane

Anypoint Platform architecture separates into two distinct planes that can be hosted independently:

![Diagram of control plane and runtime plane hosting options](/mulesoft/current/en-us/hosting-home/_images/intro-control-runtime-planes.png)

Control plane

The management layer of Anypoint Platform, where you design, deploy, and manage APIs and Mule apps.
Your organization, identity, and design-time metadata live in this plane.

Runtime plane

The components where your APIs and Mule applications are deployed and made available to your users.
The runtime plane includes the Mule runtime engine and supporting services.

## Choosing a Hosting Option

Anypoint Platform lets you host the control plane and runtime plane independently. MuleSoft names
each regional MuleSoft-managed control plane a cloud, for example US Cloud or EU Cloud. Each
Anypoint Platform organization lives in exactly one cloud. Choose a cloud (where design-time data
and metadata live) and a runtime option (who runs your applications and on what infrastructure). If
you use CloudHub or CloudHub 2.0, also choose a runtime region (where those applications execute).
After you choose a commercial cloud, see
[Anypoint Platform Control Planes Overview](https://docs.mulesoft.com/control-planes/) to sign in, create, and deploy.

Depending on your requirements, you can choose from these options:

- Use Anypoint Platform in the MuleSoft-managed control plane and runtime plane.

- Host and manage the runtime plane within your own infrastructure while connecting it with the
  MuleSoft-managed control plane.

- Host both the control plane and runtime plane locally within your infrastructure.

These sections list the available options. Use
[Control Plane and Runtime Plane Compatibility](#support-matrix-control-plane) to confirm which
combinations are supported. After you choose a runtime option, see
[High Availability and Disaster Recovery Across Deployment Models](https://docs.mulesoft.com/hosting-home/hadr-guide) for how each model
stays available and who owns failover.

## Control Plane Hosting Options

MuleSoft provides cloud-managed and self-hosted control plane options. This table summarizes each
option, including data residency and applicable compliance standards.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Control Plane</th><th>Platform URL</th><th>Data Residency</th><th>Description</th><th>Compliance / Notes</th></tr></thead><tbody><tr><td><p><a href="https://anypoint.mulesoft.com">US Cloud (default)</a></p></td><td><p><code>anypoint.mulesoft.com</code></p></td><td><p>United States</p></td><td><p>MuleSoft-managed control plane hosted in the US. Supports the widest range of runtime regions globally. See <a href="https://docs.mulesoft.com/control-planes/">Anypoint Platform Control Planes Overview</a>.</p></td><td><p>Standard commercial terms</p></td></tr><tr><td><p><a href="https://eu1.anypoint.mulesoft.com">EU Cloud</a></p></td><td><p><code>eu1.anypoint.mulesoft.com</code></p></td><td><p>European Union</p></td><td><p>MuleSoft-managed control plane hosted in the EU. Supports EU-based runtime regions. See <a href="https://docs.mulesoft.com/control-planes/">Anypoint Platform Control Planes Overview</a>.</p></td><td><p>EU data residency</p></td></tr><tr><td><p><a href="https://ca1.platform.mulesoft.com">Canada Cloud</a></p></td><td><p><code>ca1.platform.mulesoft.com</code></p></td><td><p>Canada</p></td><td rowspan="5"><p>MuleSoft-managed control plane on Salesforce Hyperforce, with one in-country runtime region. See <a href="https://docs.mulesoft.com/control-planes/">Anypoint Platform Control Planes Overview</a>.</p></td><td rowspan="5"><p>See <a href="https://docs.mulesoft.com/hyperforce/">Salesforce Hyperforce Overview</a></p></td></tr><tr><td><p><a href="https://br1.platform.mulesoft.com">Brazil Cloud</a></p></td><td><p><code>br1.platform.mulesoft.com</code></p></td><td><p>Brazil</p></td></tr><tr><td><p><a href="https://jp1.platform.mulesoft.com">Japan Cloud</a></p></td><td><p><code>jp1.platform.mulesoft.com</code></p></td><td><p>Japan</p></td></tr><tr><td><p><a href="https://in1.platform.mulesoft.com">India Cloud</a></p></td><td><p><code>in1.platform.mulesoft.com</code></p></td><td><p>India</p></td></tr><tr><td><p><a href="https://au1.platform.mulesoft.com">Australia Cloud</a></p></td><td><p><code>au1.platform.mulesoft.com</code></p></td><td><p>Australia</p></td></tr><tr><td><p><a href="https://gb1.platform.mulesoft.com">United Kingdom Cloud</a></p></td><td><p><code>gb1.platform.mulesoft.com</code></p></td><td><p>United Kingdom</p></td><td><p>MuleSoft-managed control plane hosted in the United Kingdom. See <a href="https://docs.mulesoft.com/control-planes/creating-and-deploying-mule-apps#deploy-mule-apps-to-control-planes">Deploy Mule Apps to Control Planes</a>.</p></td><td><p>United Kingdom data residency</p></td></tr><tr><td><p><a href="https://gov.anypoint.mulesoft.com">MuleSoft Government Cloud</a></p></td><td><p><code>gov.anypoint.mulesoft.com</code></p></td><td><p>United States</p></td><td><p>Federal Risk and Authorization Management Program (FedRAMP)-compliant control plane managed by MuleSoft, suitable for US government agencies.</p></td><td><p>FedRAMP authorized. See <a href="https://docs.mulesoft.com/gov-cloud/">MuleSoft Government Cloud Overview</a>.</p></td></tr><tr><td><p><a href="https://gprod1.platform.mulesoft.com">MuleSoft Government Cloud Plus</a></p></td><td><p><code>gprod1.platform.mulesoft.com</code></p></td><td><p>United States</p></td><td><p>MuleSoft-managed Hyperforce control plane for US public-sector organizations. See <a href="https://docs.mulesoft.com/govcloud-plus/">MuleSoft Government Cloud Plus</a>.</p></td><td><p>See <a href="https://docs.mulesoft.com/hyperforce/">Salesforce Hyperforce Overview</a> and <a href="https://docs.mulesoft.com/govcloud-plus/gov-cloud-plus-compliance">Security and Compliance in MuleSoft Government Cloud Plus</a>.</p></td></tr><tr><td><p>Anypoint Platform Private Cloud Edition (PCE)</p></td><td><p>N/A (self-hosted)</p></td><td><p>Customer-managed</p></td><td><p>Self-hosted control plane deployed in your own data center, virtual server, or third-party cloud (for example, Amazon Web Services (AWS)). You control where assets and metadata are stored.</p></td><td><p>Full data sovereignty. See <a href="https://docs.mulesoft.com/private-cloud/latest/">Anypoint Platform PCE</a>. Some Anypoint Platform components aren’t supported.</p></td></tr></tbody></table>

## Runtime Plane Hosting Options

MuleSoft provides different options for hosting the runtime plane:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Runtime Option</th><th>Description</th><th>Managed By</th></tr></thead><tbody><tr><td><p><a href="https://docs.mulesoft.com/cloudhub-2/">CloudHub 2.0</a></p></td><td><p>Fully managed, containerized integration platform as a service (iPaaS) for running APIs and integrations as lightweight containers in the cloud. Supports auto-scaling, high availability, and dynamic infrastructure across the runtime regions available in your control plane.</p></td><td><p>MuleSoft</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/cloudhub/">CloudHub</a></p></td><td><p>Cloud-based environment for running Mule applications in the cloud. Supports high availability, clustering, failover, and load balancing.</p></td><td><p>MuleSoft</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/runtime-fabric/latest/">Runtime Fabric</a></p></td><td><p>Container service for running Mule applications and API gateways in your data center or third-party cloud. Supports high availability, failover, clustering, and load balancing with bundled Docker and Kubernetes.</p></td><td><p>Customer (infrastructure) and MuleSoft (orchestration)</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/hybrid-standalone/">Hybrid Standalone Runtimes</a></p></td><td><p>Mule runtime engine for running applications in your environment (physical server, virtual machine (VM), or cloud such as AWS or Azure). Supports centralized management through the MuleSoft control plane while keeping deployments within your trust boundary.</p></td><td><p>Customer (infrastructure) and MuleSoft (management)</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/on-premises/latest/">On-Premises Runtimes</a></p></td><td><p>Mule runtime engine for running applications on a single instance with no required connection to the control plane. Requires you to manage high availability, failover, clustering, and load balancing, and is suited for air-gapped or disconnected environments.</p></td><td><p>Customer (fully self-managed)</p></td></tr></tbody></table>

If you use CloudHub or CloudHub 2.0, you also choose a runtime region: the geographic location where
those applications execute. A runtime region is independent of control plane data residency. For
example, deploying to Canada (Montreal) from US Cloud does not give you Canada Cloud. Runtime
Fabric, Hybrid Standalone, and On-Premises runtimes run in your infrastructure and don’t use
MuleSoft-managed runtime regions.

For CloudHub 2.0 regions, identifiers, and DNS records, see
[Runtime Plane Regions and DNS Records](https://docs.mulesoft.com/cloudhub-2/ch2-architecture#regions-and-dns-records).

## Control Plane and Runtime Plane Compatibility

This matrix shows which runtime plane options you can deploy to from each control plane. On-premises
runtimes aren’t listed because they don’t require a control plane. You install Mule and deploy
applications to that instance. If you register the Runtime Manager agent so Anypoint Platform can
manage that instance, it becomes a Hybrid Standalone runtime. See
[Run Mule Runtime Engine On-Premises](https://docs.mulesoft.com/on-premises/latest/).

<table><colgroup><col> <col> <col> <col> <col> <col> <col></colgroup><thead><tr><th>Runtime Plane</th><th>US Cloud</th><th>EU Cloud</th><th>Canada Cloud, Brazil Cloud, Japan Cloud, India Cloud, Australia Cloud, United Kingdom Cloud</th><th>MuleSoft Government Cloud</th><th>MuleSoft Government Cloud Plus</th><th>Anypoint Platform PCE</th></tr></thead><tbody><tr><td><p>CloudHub 2.0</p></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>No</p></td><td><p>Yes</p></td><td><p>No</p></td></tr><tr><td><p>CloudHub</p></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>No</p></td><td><p>Yes</p></td><td><p>No</p></td><td><p>No</p></td></tr><tr><td><p>Runtime Fabric</p></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>No</p></td><td><p>Yes</p></td><td><p>No</p></td></tr><tr><td><p>Hybrid Standalone Runtimes</p></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>Yes</p></td></tr></tbody></table>

## See Also

- [High Availability and Disaster Recovery Across Deployment Models](https://docs.mulesoft.com/hosting-home/hadr-guide)

- [Anypoint Platform Control Planes Overview](https://docs.mulesoft.com/control-planes/)

- [Salesforce Hyperforce Overview](https://docs.mulesoft.com/hyperforce/)

- [MuleSoft Government Cloud](https://docs.mulesoft.com/gov-cloud/)

- [MuleSoft Government Cloud Plus](https://docs.mulesoft.com/govcloud-plus/)

- [Anypoint Platform Private Cloud Edition](https://docs.mulesoft.com/private-cloud/latest/)

- [CloudHub 2.0](https://docs.mulesoft.com/cloudhub-2/)

- [CloudHub 2.0 Runtime Plane Regions](https://docs.mulesoft.com/cloudhub-2/ch2-architecture#regions-and-dns-records)

- [CloudHub](https://docs.mulesoft.com/cloudhub/)

- [Anypoint Runtime Fabric Overview](https://docs.mulesoft.com/runtime-fabric/latest/)

- [Hybrid Standalone Runtimes](https://docs.mulesoft.com/hybrid-standalone/)

- [Run Mule Runtime Engine On-Premises](https://docs.mulesoft.com/on-premises/latest/)
