---
product: Release Notes
version: master
---

# Agent Fabric: Agent Registry Features Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

These release notes describe new and changed Agent Fabric features for registering and managing
agents, APIs, and MCP servers in your portfolio.

To see fixed issues and the full release history, see
[Agent Fabric Release Notes](agent-fabric-release-notes).

## December 17, 2026

- Catalog lists of APIs, Model Context Protocol (MCP) servers, agents, and models now keep your
  filters during a session. Filters stay applied when you open a detail page and go back, or when
  you leave the list and return. Lists also show a clearer indicator when filters are active.

- MCP server lists in the catalog now load faster.

- You can now use a multi-account scan to keep the **Portfolio** catalogs current with one scanner
  when your services span multiple Amazon Web Services (AWS) accounts, Microsoft tenants and Power
  Platform environments, or Azure subscriptions. Multi-account scanning is available for the Amazon
  and Microsoft scanners.

  For more information, see
  [Scanning Multiple Accounts and Environments](../../agent-fabric/scanners-scan-multiple-accounts).

- You can now configure the Microsoft Copilot Studio scanner to also import draft agents, which are
  Microsoft Copilot Studio agents that aren’t published yet.

  For more information, see
  [Include Draft Agents from Microsoft Copilot Studio](../../agent-fabric/scanners-add-from-providers#copilot-studio-draft-agents).

- The Amazon API Gateway scanner now discovers, imports, and syncs both REST APIs and HTTP APIs (API
  Gateway v2). Use the new **API Types** setting to choose which types to scan. New connections scan
  both types by default. Existing connections continue to scan only REST APIs until you select
  **HTTP APIs**.

  For more information, see
  [Amazon API Gateway Scanner](../../agent-fabric/scanners-add-from-providers#amazon-api-gateway-scanner).

- For agents that the Microsoft Copilot Studio and ServiceNow AI Agents scanners discover, you can
  now see the environment where each agent runs. Agents show a source environment name and an
  environment type of **Development**, **Sandbox**, **Production**, or **Unknown**. To find agents
  by environment type, use the environment type filter on the **Agents** page or the **Environment**
  filter on the **Instances** tab. You can also search by environment name.

  For Microsoft Copilot Studio, the scanner reads the environment name and type from Power Platform
  after a Power Platform administrator registers the scanner’s app as a management application. For
  ServiceNow, you enter the environment name and type when you configure the scanner.

  For more information, see
  [View Environment Types for Scanned Agents](../../agent-fabric/scanners-environment-types).

- When you scan Microsoft Foundry, you can now publish the Azure AI Search index name (`index_name`)
  for agents that use a Foundry IQ knowledge base. To publish the index name, grant the scanner’s
  app registration read-only access to the Azure AI Search service.

  For more information, see
  [Microsoft Foundry Scanner](../../agent-fabric/scanners-add-from-providers#foundry-scanner).

- You can now create a Microsoft Copilot Studio MCP scanner to discover MCP servers attached to
  published Microsoft Copilot Studio agents in your Microsoft Dataverse environment.

  For more information, see
  [Scanner Prerequisites by Provider](../../agent-fabric/scanners-prerequisites-reference).

## December 4, 2026

- You can now add a scanner for Informatica Cloud Data Governance and Catalog (CDGC) to discover
  data assets in your organization alongside your agents, MCP servers, and APIs. For more
  information see
  [Informatica Cloud Data Governance and Catalog (CDGC) Scanner](../../agent-fabric/scanners-add-from-providers#informatica-cdgc-scanner).

- You can now browse the data assets that your Informatica CDGC scanner discovers in the new Data
  catalog. A data asset is a catalog source, such as a database, and its metadata, imported from
  Informatica CDGC. The metadata includes the source’s databases, schemas, and tables, and the
  descriptions, sensitivity levels, and business glossary terms that CDGC applies to them. For more
  information see [View Data Assets in the Data Catalog](../../agent-fabric/data-assets-view).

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
  [Scanner OAuth Authorization](../../agent-fabric/scanners-add-from-providers#scanner-oauth-authorization).

- You can now register remote MCP servers that require browser-based OAuth 2.1 Authorization Code
  with PKCE authentication.

- Dropdowns now support type-ahead search, so you can quickly find items in long lists, such as AWS
  regions.

- The welcome dialog now reflects the Agent Fabric brand.
