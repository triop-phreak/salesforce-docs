---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2a8fdc26d23e6a274c3eaa1981fac60fc573d48138d1faff4e4269b007262e6d
title: Anypoint Platform PCE Overview
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/private-cloud/3.2/index.md
canonical_url: https://docs.mulesoft.com/private-cloud/3.2/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5796d3ef1801f052a5e3fed63575d0623cd15b7dcd8d373f0e0503ad014a8fcb
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "3.2"
latest: false
---
---
product: Anypoint Platform Private Cloud Edition
version: 3.2
---

# Anypoint Platform PCE Overview

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

With Anypoint Platform Private Cloud Edition (Anypoint Platform PCE), you run and manage Mule
applications on your local servers using your required security policies. With Anypoint Platform
PCE, the control plane functionality is locally available and does not require interaction with
external systems or public internet connectivity. You configure and run Anypoint Platform software
and maintain all data storage, processing, and transmission. Refer to the following table for
components included in Anypoint Platform PCE.

Anypoint Platform PCE uses Docker and Kubernetes to provide built-in high availability and
scalability. You can install the platform without understanding Docker or Kubernetes, but you must
understand how they work to manage and troubleshoot the platform.

For information about a previous version of Anypoint Platform PCE, select the version in the
documentation sidebar.

## Anypoint Platform PCE Components

The following table provides component information for Anypoint Platform PCE:

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Component</th><th>Included</th><th>Not Included</th><th>Description</th></tr></thead><tbody><tr><td><p>Anypoint Code Builder</p></td><td></td><td><p>X</p></td><td><p>Enables you to create API specifications, implementations, and integration projects.</p></td></tr><tr><td><p>Anypoint Runtime Manager</p></td><td><p>X</p></td><td></td><td><p>Enables you to track and manage your deployed Mule applications.</p></td></tr><tr><td><p>Runtime Fabric Management (including Security Edge and Tokenization)</p></td><td></td><td><p>X</p></td><td><p>Automates the deployment and orchestration of customer-hosted Mule applications and API gateways.</p></td></tr><tr><td><p>Anypoint API Manager</p></td><td><p>X</p></td><td></td><td><p>Enables you to manage your registered APIs.</p></td></tr><tr><td><p>Secrets Manager</p></td><td></td><td><p>X</p></td><td><p>Stores and manages secrets for supported Anypoint Platform services.</p></td></tr><tr><td><p>Anypoint Exchange</p></td><td><p>X</p></td><td></td><td><p>Enables your organization to share various assets for reuse across integration projects.</p></td></tr><tr><td><p>Access Management</p></td><td><p>X</p></td><td></td><td><p>Enables you to create your Anypoint Platform account or configure external federated identity.</p></td></tr><tr><td><p>Anypoint Analytics - Insights</p></td><td></td><td><p>X</p></td><td><p>Provides in-depth visibility into business transactions and events on your Mule apps deployed to CloudHub and on-premises servers.</p></td></tr><tr><td><p>Anypoint Analytics - Anypoint Visualizer</p></td><td></td><td><p>X</p></td><td><p>Enables you to explore your application network via an application network graph.</p></td></tr><tr><td><p>Anypoint Analytics - API</p></td><td></td><td><p>X</p></td><td><p>Provides insight into how your APIs are being used and how they are performing.</p></td></tr><tr><td><p>Anypoint Monitoring</p></td><td><p>X</p></td><td></td><td><p>Provides visibility into integrations, Mule flows, and components in your application network.</p></td></tr><tr><td><p>Object Store</p></td><td></td><td><p>X</p></td><td><p>Object Store v2 allows CloudHub applications to store data and states across batch processes, Mule components, and applications, either from within an application or by using the Object Store REST API.</p></td></tr><tr><td><p>Anypoint MQ</p></td><td></td><td><p>X</p></td><td><p>A multi-tenant cloud messaging service that enables you to perform advanced asynchronous messaging scenarios between tenant applications.</p></td></tr><tr><td><p>API Testing</p></td><td></td><td><p>X</p></td><td><p>Provides a testing framework that enables you to easily build automated tests for your integrations and APIs.</p></td></tr></tbody></table>

For Anypoint Platform PCE version 3.2, the following policies are included with API Manager:

<table><colgroup><col> <col></colgroup><thead><tr><th>Policy</th><th>Version</th></tr></thead><tbody><tr><td><p>Basic authentication: Simple</p></td><td><p>1.2.2</p></td></tr><tr><td><p>Basic Authentication - LDAP</p></td><td><p>1.3.1</p></td></tr><tr><td><p>Client ID Enforcement</p></td><td><p>1.2.4</p></td></tr><tr><td><p>Cross-Origin Resource Sharing</p></td><td><p>1.2.1</p></td></tr><tr><td><p>Detokenization</p></td><td><p>1.1.2</p></td></tr><tr><td><p>Tokenization</p></td><td><p>1.1.2</p></td></tr><tr><td><p>Header Injection</p></td><td><p>1.2.1</p></td></tr><tr><td><p>Header Removal</p></td><td><p>1.0.3</p></td></tr><tr><td><p>HTTP Caching</p></td><td><p>1.0.5</p></td></tr><tr><td><p>IP Blocklist</p></td><td><p>1.0.0</p></td></tr><tr><td><p>IP Allowlist</p></td><td><p>1.0.0</p></td></tr><tr><td><p>JSON Threat Protection</p></td><td><p>1.1.5</p></td></tr><tr><td><p>JWT Validation</p></td><td><p>1.3.0</p></td></tr><tr><td><p>Message Logging</p></td><td><p>1.0.0</p></td></tr><tr><td><p>Mule OAuth 2.0 Access Token</p></td><td><p>1.5.1</p></td></tr><tr><td><p>OpenAM OAuth 2.0 Token Enforcement</p></td><td><p>1.5.1</p></td></tr><tr><td><p>OpenID Connect OAuth 2.0 Token Enforcement</p></td><td><p>1.5.1</p></td></tr><tr><td><p>PingFederate Access Token Enforcement</p></td><td><p>1.5.1</p></td></tr><tr><td><p>Rate Limiting</p></td><td><p>1.3.6</p></td></tr><tr><td><p>Rate Limiting - SLA based</p></td><td><p>1.2.8</p></td></tr><tr><td><p>Spike Control</p></td><td><p>1.1.5</p></td></tr><tr><td><p>XML Threat Protection</p></td><td><p>1.1.4</p></td></tr></tbody></table>

For additional information about policies, refer to
[Policies](https://docs.mulesoft.com/gateway/latest/gateway-secure-apis).

## Mule Runtime Version Compatibility

- Anypoint Platform PCE is compatible with Mule runtime engine v3.9 and later.

- Anypoint Platform PCE supports the Mule runtime engine LTS and Edge release channels. The
  recommended customer profile is LTS. For more information, visit
  [Edge and LTS Releases for Mule](https://docs.mulesoft.com/release-notes/mule-runtime/lts-edge-release-cadence).

## Features Shipped with Anypoint Platform PCE Version 3.2

Refer to
[Anypoint Platform Private Cloud Release Notes](https://docs.mulesoft.com/release-notes/pce/anypoint-private-cloud-release-notes)
for detailed release information.

Anypoint Platform PCE version 3.2 contains the following features:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Component</th><th>Feature Description</th><th>Feature Version</th></tr></thead><tbody><tr><td rowspan="15"><p>Exchange</p></td><td><p>API Metadata Service</p></td><td><p>v0.7.636</p></td></tr><tr><td><p>Asset Manager Service</p></td><td><p>v1.0.504</p></td></tr><tr><td><p>Asset Portal Service</p></td><td><p>v0.6.1192</p></td></tr><tr><td><p>Assets Reviews Service</p></td><td><p>v0.8.71</p></td></tr><tr><td><p>Custom Assets Facade Service</p></td><td><p>v0.9.246</p></td></tr><tr><td><p>Customization Service</p></td><td><p>v0.6.214</p></td></tr><tr><td><p>Dependency Resolver Service</p></td><td><p>v0.6.469</p></td></tr><tr><td><p>File Service</p></td><td><p>v1.1.47</p></td></tr><tr><td><p>File Upload Service</p></td><td><p>v0.6.86</p></td></tr><tr><td><p>Graph Node Service</p></td><td><p>v0.2.172</p></td></tr><tr><td><p>Graph Service</p></td><td><p>v0.8.584</p></td></tr><tr><td><p>Maven Facade Service</p></td><td><p>v0.7.757</p></td></tr><tr><td><p>Search Service</p></td><td><p>v0.8.250</p></td></tr><tr><td><p>Exchange UI</p></td><td><p>v0.8.4803</p></td></tr><tr><td><p>XAPI Service</p></td><td><p>v0.8.2127</p></td></tr><tr><td><p>Connectivity</p></td><td><p>REST Connect Service</p></td><td><p>v1.12.40</p></td></tr><tr><td rowspan="7"><p>API Platform</p></td><td><p>API Platform API</p></td><td><p>v2.7.792</p></td></tr><tr><td><p>API Platform Web</p></td><td><p>v1.15.117</p></td></tr><tr><td><p>API Manager Web</p></td><td><p>v1.5.1031</p></td></tr><tr><td><p>Contract Caching Service</p></td><td><p>v1.1.158</p></td></tr><tr><td><p>API Proxy Builder Service</p></td><td><p>v1.2.123</p></td></tr><tr><td><p>RAML Parser Service</p></td><td><p>v0.3.102</p></td></tr><tr><td><p>Proxies XAPI Service</p></td><td><p>v1.2.206</p></td></tr><tr><td rowspan="2"><p>API Designer</p></td><td><p>API Designer XAPI</p></td><td><p>v3.41.0</p></td></tr><tr><td><p>API Designer UI</p></td><td><p>v2.44.0</p></td></tr><tr><td><p>Mocking Service</p></td><td><p>Mocking Service</p></td><td><p>v2.41.0</p></td></tr><tr><td rowspan="3"><p>Mozart</p></td><td><p>Design Center UI</p></td><td><p>v2.0.143</p></td></tr><tr><td><p>Mozart XAPI</p></td><td><p>v2.0.232</p></td></tr><tr><td><p>Mozart Project Manager Service</p></td><td><p>v3.0.45</p></td></tr><tr><td rowspan="8"><p>Runtime Manager</p></td><td><p>Cloudhub MCM</p></td><td><p>v2.17.155</p></td></tr><tr><td><p>Cloudhub UI</p></td><td><p>1.100</p></td></tr><tr><td><p>AMC UI REST Facade</p></td><td><p>v2.12.75</p></td></tr><tr><td><p>Hybrid REST</p></td><td><p>v2.31.269</p></td></tr><tr><td><p>Metadata Manager</p></td><td><p>1.9.49</p></td></tr><tr><td><p>Platform Alerts</p></td><td><p>1.10.59</p></td></tr><tr><td><p>Mule Message Processor</p></td><td><p>v2.0.37</p></td></tr><tr><td><p>Platform Messages</p></td><td><p>1.7.58</p></td></tr><tr><td rowspan="6"><p>Access Management</p></td><td><p>Authentication Server</p></td><td><p>v1.2.48</p></td></tr><tr><td><p>Core Services UI</p></td><td><p>v0.81.x</p></td></tr><tr><td><p>Anypoint Sign In</p></td><td><p>v0.81.x</p></td></tr><tr><td><p>Audit Log</p></td><td><p>v0.81.x</p></td></tr><tr><td><p>Landing Page UI</p></td><td><p>v0.81.x</p></td></tr><tr><td><p>Navbar</p></td><td><p>v0.81.x</p></td></tr><tr><td><p>Anypoint Platform PCE</p></td><td><p>Anypoint Platform PCE Packaging</p></td><td><p>v3.2.0</p></td></tr><tr><td><p>API Modeling Framework (AMF)</p></td><td><p>AMF Service</p></td><td><p>v1.2.49</p></td></tr><tr><td rowspan="2"><p>VCS</p></td><td><p>VCS</p></td><td><p>v0.24+</p></td></tr><tr><td><p>VCS Git Proxy</p></td><td><p>v0.2.132+</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>Studio</p></td><td><p>v7.15.0</p></td></tr></tbody></table>

## Add-On Features Supported by Anypoint Platform PCE Version 3.2

<table><colgroup><col> <col></colgroup><thead><tr><th>Feature</th><th>Version</th></tr></thead><tbody><tr><td><p>Anypoint Monitoring</p></td><td><p>v0.6.2.0</p></td></tr></tbody></table>

## See Also

- [Supported Configurations](https://docs.mulesoft.com/private-cloud/3.2/supported-cluster-config)

- [Product Prerequisites](https://docs.mulesoft.com/private-cloud/3.2/install-checklist)

- [Runtime Manager](https://docs.mulesoft.com/runtime-manager/)

- [Anypoint Exchange](https://docs.mulesoft.com/exchange/)

- [API Manager](https://docs.mulesoft.com/api-manager/latest/)

- [Docker](https://www.docker.com/)

- [Kubernetes](https://kubernetes.io/)
