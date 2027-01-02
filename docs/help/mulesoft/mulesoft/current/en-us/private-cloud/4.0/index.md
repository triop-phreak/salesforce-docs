---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8cbcae5d2745abfbf08725c4bd86370838f9a1dd803ea6c52fedd1c0c8d1660c
title: Anypoint Platform PCE Overview
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/private-cloud/4.0/index.md
canonical_url: https://docs.mulesoft.com/private-cloud/4.0/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b26a6c0486f20e956281856d52fb8d2ceb3061af3601d7611d9db586822a9eef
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

# Anypoint Platform PCE Overview

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Run and manage Mule apps on your local servers following your security policies by using Anypoint
Platform Private Cloud Edition (Anypoint Platform PCE). Anypoint Platform PCE offers local MuleSoft
control plane functionality, with no external system interactions or internet connectivity required,
maintaining all data storage, processing, and transmission. Anypoint Platform PCE uses Kubernetes
for built-in high availability and scalability. While you can install it without deep Kubernetes
knowledge, understanding these tools is essential for management and troubleshooting.

Anypoint Platform PCE version 4.0 runs on enterprise-ready Kubernetes Red Hat OpenShift, Amazon EKS
Anywhere (EKS-A), and Rancher Kubernetes Engine (RKE2). Additionally, it supports Java 17, in
addition to Java 8 and 11.

For information about a previous version of Anypoint Platform PCE, select the version in the
documentation sidebar.

## Before You Begin

### Upgrade to Anypoint Platform PCE version 4.0

If you are upgrading from version 3.2.3 of Anypoint Platform PCE to version 4.0, see
[Upgrading Anypoint Platform PCE 3.2.3 to 4.0](https://docs.mulesoft.com/private-cloud/4.0/upgrade).

> [!NOTE] If you’re using a version of Anypoint Platform PCE earlier than 3.2.3, upgrade to version
> 3.2.3 first. Then proceed with upgrading to version 4.0.

### Install Anypoint Platform PCE 4.0

If you are installing Anypoint Platform PCE version 4.0 for the first time, see
[Installing Anypoint Platform PCE](https://docs.mulesoft.com/private-cloud/4.0/install-workflow).

To install Anypoint Platform PCE on OpenShift, see
[Installing Anypoint Platform PCE on OpenShift](https://docs.mulesoft.com/private-cloud/4.0/install-openshift).

## Anypoint Platform PCE Components

The following table provides component information for Anypoint Platform PCE:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Component</th><th>Included</th><th>Description</th></tr></thead><tbody><tr><td><p>Access Management</p></td><td><p>Yes</p></td><td><p>Enables you to create your Anypoint Platform account or configure external federated identity.</p></td></tr><tr><td><p>Anypoint API Manager</p></td><td><p>Yes</p></td><td><p>Enables you to manage your registered APIs.</p></td></tr><tr><td><p>Anypoint Analytics - API</p></td><td><p>No</p></td><td><p>Provides insight into how your APIs are being used and how they are performing.</p></td></tr><tr><td><p>Anypoint Analytics - Anypoint Visualizer</p></td><td><p>No</p></td><td><p>Enables you to explore your application network via an application network graph.</p></td></tr><tr><td><p>Anypoint Analytics - Insights</p></td><td><p>No</p></td><td><p>Provides in-depth visibility into business transactions and events on your Mule apps deployed to CloudHub and on-premises servers.</p></td></tr><tr><td><p>Anypoint Code Builder</p></td><td><p>No</p></td><td><p>Enables you to create API specifications, implementations, and integration projects.</p></td></tr><tr><td><p>Anypoint Exchange</p></td><td><p>Yes</p></td><td><p>Enables your organization to share various assets for reuse across integration projects.</p></td></tr><tr><td><p>Anypoint Monitoring</p></td><td><p>No</p></td><td><p>Provides visibility into integrations, Mule flows, and components in your application network.</p></td></tr><tr><td><p>Anypoint MQ</p></td><td><p>No</p></td><td><p>A multi-tenant cloud messaging service that enables you to perform advanced asynchronous messaging scenarios between tenant applications.</p></td></tr><tr><td><p>Anypoint Runtime Fabric Management</p></td><td><p>No</p></td><td><p>Automates the deployment and orchestration of customer-hosted Mule applications and API gateways.</p></td></tr><tr><td><p>Anypoint Runtime Manager</p></td><td><p>Yes</p></td><td><p>Enables you to track and manage your deployed Mule applications.</p></td></tr><tr><td><p>API Testing</p></td><td><p>No</p></td><td><p>Provides a testing framework that enables you to easily build automated tests for your integrations and APIs.</p></td></tr><tr><td><p>Object Store</p></td><td><p>No</p></td><td><p>Object Store v2 allows CloudHub applications to store data and states across batch processes, Mule components, and applications, either from within an application or by using the Object Store REST API.</p></td></tr><tr><td><p>Secrets Manager</p></td><td><p>No</p></td><td><p>Stores and manages secrets for supported Anypoint Platform services.</p></td></tr></tbody></table>

## Mule Runtime Version Compatibility

- Anypoint Platform PCE is compatible with Mule runtime engine versions 4.3 - 4.6. Use version 4.6
  LTS to get the best performance from all Anypoint Platform connectors.

- Anypoint Platform PCE supports the Mule runtime engine LTS and Edge release channels. The
  recommended customer profile is LTS. For more information, visit
  [Edge and LTS Releases for Mule](https://docs.mulesoft.com/release-notes/mule-runtime/lts-edge-release-cadence).

## Java Version Compatibility

Anypoint Platform PCE is compatible with Java 17, 11, and 8.

## Features Shipped with Anypoint Platform PCE Version 4.0

Refer to
[Anypoint Platform Private Cloud Release Notes](https://docs.mulesoft.com/release-notes/pce/anypoint-private-cloud-release-notes)
for detailed release information.

Anypoint Platform PCE version 4.0 contains the following features:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Component</th><th>Feature Description</th><th>Feature Version</th></tr></thead><tbody><tr><td rowspan="6"><p>Access Management</p></td><td><p>Audit Log</p></td><td><p>v5.1.45</p></td></tr><tr><td><p>Authentication Server</p></td><td><p>v1.2.460</p></td></tr><tr><td><p>Authentication Server UI</p></td><td><p>v2.1.240-56.develop</p></td></tr><tr><td><p>Anypoint Sign In</p></td><td><p>v3.2.143</p></td></tr><tr><td><p>Anypoint Roles Client</p></td><td><p>v8.1.1573</p></td></tr><tr><td><p>ARC Informer</p></td><td><p>v1.0.374</p></td></tr><tr><td rowspan="3"><p>API Designer</p></td><td><p>API Designer DC Projects Service</p></td><td><p>v3.13.1</p></td></tr><tr><td><p>API Designer DC XAPI Service</p></td><td><p>v2.11.2</p></td></tr><tr><td><p>API Designer DC UI</p></td><td><p>v2.10.5</p></td></tr><tr><td rowspan="9"><p>API Manager</p></td><td><p>API Manager API DB Migrations</p></td><td><p>v1.0.451</p></td></tr><tr><td><p>API Manager API Platform Web</p></td><td><p>v1.15.204</p></td></tr><tr><td><p>API Manager API Proxy Builder Service</p></td><td><p>v1.3.69</p></td></tr><tr><td><p>API Manager API</p></td><td><p>v2.31.5</p></td></tr><tr><td><p>API Manager Contract Caching DB Migrations</p></td><td><p>v1.0.238</p></td></tr><tr><td><p>API Manager Contract Caching Service</p></td><td><p>v1.1.418</p></td></tr><tr><td><p>API Manager Proxies XAPI Service</p></td><td><p>v1.24.0</p></td></tr><tr><td><p>API Manager RAML Parser Service</p></td><td><p>v0.3.159</p></td></tr><tr><td><p>API Manager Web</p></td><td><p>v1.29.1</p></td></tr><tr><td><p>API Modeling Framework (AMF)</p></td><td><p>AMF Service</p></td><td><p>v1.4.61</p></td></tr><tr><td><p>Connectivity</p></td><td><p>REST Connect Service</p></td><td><p>v1.14.53</p></td></tr><tr><td rowspan="24"><p>Exchange</p></td><td><p>Asset Manager DB Migrations</p></td><td><p>v2.0.20</p></td></tr><tr><td><p>Asset Manager Service</p></td><td><p>v1.0.808</p></td></tr><tr><td><p>Asset Portals DB Migrations</p></td><td><p>v2.0.25</p></td></tr><tr><td><p>Asset Portals Service</p></td><td><p>v0.6.1503</p></td></tr><tr><td><p>Content Provider</p></td><td><p>v1.0.12</p></td></tr><tr><td><p>Custom Assets Facade Service</p></td><td><p>v0.9.436</p></td></tr><tr><td><p>Customization Service</p></td><td><p>v0.6.214</p></td></tr><tr><td><p>Dependency Resolver Service</p></td><td><p>v0.8.27</p></td></tr><tr><td><p>File Service</p></td><td><p>v1.1.47</p></td></tr><tr><td><p>File Upload Service</p></td><td><p>v1.1.226</p></td></tr><tr><td><p>Maven Facade Service</p></td><td><p>v0.8.47</p></td></tr><tr><td><p>Region Synchronizer Service</p></td><td><p>v0.2.147</p></td></tr><tr><td><p>Exchange API Metadata DB Migrations</p></td><td><p>v1.7.324</p></td></tr><tr><td><p>Exchange API Metadata Service</p></td><td><p>v0.7.954</p></td></tr><tr><td><p>Exchange Asset Reviews DB Migrations</p></td><td><p>v1.6.359</p></td></tr><tr><td><p>Exchange Asset Reviews Service</p></td><td><p>v0.8.353</p></td></tr><tr><td><p>Exchange Customization DB Migrations</p></td><td><p>v1.0.264</p></td></tr><tr><td><p>Exchange Customization Service</p></td><td><p>v0.6.576</p></td></tr><tr><td><p>Exchange Customization Service</p></td><td><p>v0.6.576</p></td></tr><tr><td><p>Exchange Graph Node Service</p></td><td><p>v0.2.563</p></td></tr><tr><td><p>Exchange Search DB Migrations</p></td><td><p>v1.7.283</p></td></tr><tr><td><p>Exchange Search Service</p></td><td><p>v1.0.90</p></td></tr><tr><td><p>Exchange UI</p></td><td><p>v1.0.126</p></td></tr><tr><td><p>Exchange XAPI Service</p></td><td><p>v0.8.2717</p></td></tr><tr><td><p>Mocking Service</p></td><td><p>Mocking Service</p></td><td><p>v2.68.6</p></td></tr><tr><td rowspan="5"><p>Runtime Manager</p></td><td><p>Application Manager DB Migration</p></td><td><p>v1.0.92</p></td></tr><tr><td><p>Application Manager Service</p></td><td><p>v2.33.0</p></td></tr><tr><td><p>Atlas Service</p></td><td><p>v1.9.109</p></td></tr><tr><td><p>Mule Agent</p></td><td><p>v2.6.6</p></td></tr><tr><td><p>MCM Service</p></td><td><p>v2.17.322</p></td></tr><tr><td rowspan="3"><p>Runtime Services</p></td><td><p>Anypoint Flash Platform Messages DB Migrations</p></td><td><p>v1.1.31</p></td></tr><tr><td><p>Platform Messages</p></td><td><p>v2.2.21</p></td></tr><tr><td><p>Mule Message Processor</p></td><td><p>v3.2.17</p></td></tr></tbody></table>

## See Also

- [Anypoint Platform PCE Prerequisites](https://docs.mulesoft.com/private-cloud/4.0/install-checklist)

- [Installing Anypoint Platform Private Cloud Edition (Anypoint Platform PCE)](https://docs.mulesoft.com/private-cloud/4.0/install-workflow)

- [Upgrading Anypoint Platform PCE v3.2.3 to v4.0.0](https://docs.mulesoft.com/private-cloud/4.0/upgrade)
