---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 40b0b3f43e9a824a88141db265b03a64f66cadf7408edc9da4dd64b241ddb2c0
title: Add Services to Your Portfolio
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/agent-fabric/services-add-to-portfolio.md
canonical_url: https://docs.mulesoft.com/agent-fabric/services-add-to-portfolio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a715ebdbc15eab360154fe782c0e5d8fc33b46f21210155ad9dabb80db01fd6e
description: MuleSoft Documentation Site
products:
  - Agent Fabric
latest: true
---
---
product: Agent Fabric
keywords: add services, portfolio, service registration, service types, workflow
---

# Add Services to Your Portfolio

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Your **Portfolio** is organized into catalogs: **Agents**, **MCP Servers**, **Model Proxies**,
**APIs**, **Data**, and **Gateways**. Each catalog holds the services (or gateway entries) your
organization registered or imported for governance, monitoring, and deployment. Services enter a
catalog through automated provider discovery or manual registration. For procedures, use the topics
linked in each section.

Watch this video to see how to register services in your portfolio:

![](https://play.vidyard.com/SUqMBGoqtj3yrXE68cET34.jpg)

<table><colgroup><col> <col></colgroup><thead><tr><th>Approach</th><th>What Happens</th></tr></thead><tbody><tr><td><p><a href="https://docs.mulesoft.com/agent-fabric/services-connect-providers-to-add">Connect to Service Providers</a></p></td><td><p>You add a provider scanner from <strong>Home</strong> or from a catalog in <strong>Portfolio</strong>. Scans discover services on supported cloud platforms and register them in the matching catalog.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/agent-fabric/akamai-risk-correlation">Correlate Risk Using Akamai API Security</a></p></td><td><p>The Akamai API Security scanner doesn’t import or register services. It correlates Akamai security data to existing services and surfaces risk scores, findings, and incidents in catalog views.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/agent-fabric/scanners-add-from-providers#informatica-cdgc-scanner">Informatica CDGC Scanner</a></p></td><td><p>The Informatica Cloud Data Governance and Catalog (CDGC) scanner behaves differently from service-import scanners. Instead of discovering agents, APIs, or MCP servers, it imports data assets into the <strong>Data</strong> catalog. Data assets can’t be registered manually.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/agent-fabric/services-register-manually">Register Services Manually</a></p></td><td><p>You start an <strong>Add …</strong> workflow from <strong>Home</strong> or from the catalog for that service type. You supply metadata, specifications, endpoints, or cards to register the service without a provider scanner.</p></td></tr></tbody></table>

Gateway creation starts in Anypoint Platform, which you can open from the enhanced MuleSoft
experience.

## Before You Begin

Before getting started, make sure you have:

- An Anypoint Platform account.

- One of these permissions:

  - Exchange: Exchange Contributor

  - Exchange: Exchange Administrator

  - Exchange: Exchange Creator

  For more information, see [Agent Fabric Permissions](https://docs.mulesoft.com/agent-fabric/get-started#permissions).

## Workflow Entry Points

- **Home**

  Use **Add Services** to open provider connection or manual registration, then select the service
  type.

- **Portfolio**

  Open the **Agents**, **MCP Servers**, **Model Proxies**, **APIs**, **Data**, or **Gateways**
  catalog. Use the add control for that type (for example, **Add API** or **Add Agent**), then
  select the available flow. For gateways, **Add Gateway** opens gateway creation in Anypoint
  Platform.

Navigation labels can vary by catalog, enabled features, and release.

To deploy the gateway, see
[Get Started with Omni Gateway](https://docs.mulesoft.com/gateway/latest/gateway-getting-started-overview).

## Service Type Registration Options

**Agents**

Register by uploading an agent card or connect an agent provider scanner for discovery.

**MCP Servers**

Register with an MCP URL or a schema file, or connect an MCP server provider.

**Model Proxies**

Register manually by creating a model proxy with a routing strategy that routes requests by provider
or semantic matching.

**APIs**

Register with an API specification, or connect an API provider so scans import APIs into the
**APIs** catalog.

**Data**

Register data by creating an Informatica CDGC scanner. See
[Informatica CDGC Scanner](https://docs.mulesoft.com/agent-fabric/scanners-add-from-providers#informatica-cdgc-scanner).

When the scanner runs, it imports each Informatica Cloud Data Governance and Catalog (CDGC) catalog
source into the **Data** catalog, including:

- Catalog source name, type, description, source, and owner

- The hierarchy of databases, schemas, and tables in the catalog source

- Sensitivity classifications and associated business glossary terms

  To browse data assets after the scanner runs, see
  [View Data Assets in the Data Catalog](https://docs.mulesoft.com/agent-fabric/data-assets-view).

**Gateways**

Omni Gateway routes traffic to your services and enforces policies on it. You need an Omni Gateway
to create a managed instance or a model proxy. Select **Add Gateway** to open Omni Gateway setup in
Anypoint Platform. To choose a gateway type and deploy it, see
[Get Started with Omni Gateway](https://docs.mulesoft.com/gateway/latest/gateway-getting-started-overview).

For more information about registering any of these types, see
[Register Services Manually](https://docs.mulesoft.com/agent-fabric/services-register-manually) and
[Connect to Service Providers](https://docs.mulesoft.com/agent-fabric/services-connect-providers-to-add).

## See Also

- [Scanner Prerequisites by Provider](https://docs.mulesoft.com/agent-fabric/scanners-prerequisites-reference)

- [Correlate Risk Using Akamai API Security](https://docs.mulesoft.com/agent-fabric/akamai-risk-correlation)

- [Connect to Service Providers](https://docs.mulesoft.com/agent-fabric/services-connect-providers-to-add)

- [Register Services Manually](https://docs.mulesoft.com/agent-fabric/services-register-manually)

- [Enable Automated Service Discovery](https://docs.mulesoft.com/agent-fabric/scanners-add-from-providers)

- [View Service Details in the Portfolio](https://docs.mulesoft.com/agent-fabric/services-view-details)
