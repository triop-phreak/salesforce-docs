---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 79076454e69443bc261fec5cd91a5b9fce49e876aa73a1cd1327c1f384828e94
title: "Agent Fabric: Agent Registry Features Release Notes"
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/agent-fabric/agent-fabric-agent-registry-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/agent-fabric/agent-fabric-agent-registry-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3d00117d5bc55598bf600285bde41f3c8bd7aa29109726ec649773d78f41cd68
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Agent Fabric: Agent Registry Features Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

These release notes describe new and changed Agent Fabric features for registering and managing
agents, APIs, and MCP servers in your portfolio.

To see fixed issues and the full release history, see
[Agent Fabric Release Notes](https://docs.mulesoft.com/release-notes/agent-fabric/agent-fabric-release-notes).

## December 4, 2026

- You can now add a scanner for Informatica Cloud Data Governance and Catalog (CDGC) to discover
  data assets in your organization alongside your agents, MCP servers, and APIs. For more
  information see
  [Informatica Cloud Data Governance and Catalog (CDGC) Scanner](https://docs.mulesoft.com/agent-fabric/scanners-add-from-providers#informatica-cdgc-scanner).

- You can now browse the data assets that your Informatica CDGC scanner discovers in the new Data
  catalog. A data asset is a catalog source, such as a database, and its metadata, imported from
  Informatica CDGC. The metadata includes the source’s databases, schemas, and tables, and the
  descriptions, sensitivity levels, and business glossary terms that CDGC applies to them. For more
  information see [View Data Assets in the Data Catalog](https://docs.mulesoft.com/agent-fabric/data-assets-view).

- The business group switcher now includes search and shows child business groups nested under their
  parent business group, so you can find a business group faster in organizations with many business
  groups.

## November 9, 2026

- You can now use global search to find assets across your organization’s private assets and public
  MuleSoft assets from one search box. Global search:

  - Groups results by asset type and orders them by relevance within each group.

  - Shows up to four results for each asset type.

  - Lists private assets before public assets.

    Global search doesn’t include every service type. For example, gateways don’t appear in global
    search results.

- List and table filters now persist when you reload the page or use browser navigation, and they’re
  included when you share a link.

## October 14, 2026

- You can now create a ServiceNow AI agent scanner to discover agents from ServiceNow.

- You can now create a Kong Gateway scanner to discover MCP servers from Kong Gateway.

- You can now use OAuth 2.0 Authorization Code for Google Vertex AI scanners to create, authorize,
  and test the provider connection before you continue scanner setup.

  For more information, see
  [Scanner OAuth Authorization](https://docs.mulesoft.com/agent-fabric/scanners-add-from-providers#scanner-oauth-authorization).

- You can now register remote MCP servers that require browser-based OAuth 2.1 Authorization Code
  with PKCE authentication.

- Dropdowns now support type-ahead search, so you can quickly find items in long lists, such as AWS
  regions.

- The welcome dialog now reflects the Agent Fabric brand.
