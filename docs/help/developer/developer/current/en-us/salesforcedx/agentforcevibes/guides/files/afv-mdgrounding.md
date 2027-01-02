---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e30ba4d42cc881eac1f55dca50044891ad7db989676fec8e9f5d14f5d2c67344
title: Metadata Grounding MCP Server
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/agentforcevibes/guides/files/afv-mdgrounding.md
canonical_url: https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-mdgrounding.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b27ced85077842cf09b11ab5edd67da7940723b356a290335312e3bc670aa1d8
products:
  - Agentforce
---
# Metadata Grounding MCP Server 

The Metadata Grounding MCP (Model Context Protocol) server connects Agentforce Vibes to Salesforce Catalog, a unified metadata intelligence platform built on Data 360. The agent can search, explain, and reason about your org's metadata. Use it to discover, understand, and reuse existing metadata components when building new features.

For billing information, see [Billing Considerations for Salesforce Catalog](https://help.salesforce.com/s/articleView?id=data.c360_a_salesforce_catalog.htm&type=5).


## What the Agent Can Do

With the Metadata Grounding server enabled, Agentforce Vibes can:

- **Discover Metadata by meaning.** Find components by semantic description rather than exact API name. For example: "Is there already a flow that creates a case?"
- **Understand Metadata purpose and usage.** Describe what a specific field or component does and how it's used in your org. For example: "What fields does the Loyalty Transaction object have?"
- **Reuse existing Metadata when building new features.** Search for relevant metadata before generating new components to avoid duplication. For example: "Before I create a loyalty points field, check whether one already exists and show me its type and description."

The server matches metadata types with blank descriptions mostly by name.

## Enable in Agentforce Vibes

Follow these steps to enable the Metadata Grounding MCP server in Agentforce Vibes.

### Prerequisites

This server is available in any org edition that Data 360 supports, with API Enabled and Data 360 and Salesforce Catalog provisioned.

Two roles apply:

- **Administrator:** Enables the Metadata Grounding MCP server in org Setup. See [Activate MCP Servers](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/activate-mcp-servers.html).
- **Developer:** Must have the Customize Application permission. Without it, the server shows as connected in the Toolkit but returns no results.

The server returns only metadata that the authenticated user has permission to access.

After the MCP server is set up:

1. Open the Agentforce Vibes panel and click the **Toolkit** tab.
2. Click **MCP Servers**.
3. Locate **Salesforce Metadata Grounding** under the **Platform** group.
4. If Metadata Grounding isn't yet available, turn on [Salesforce Catalog](https://help.salesforce.com/s/articleView?id=data.c360_a_sf_catalog_enable.htm&type=5) in your org. Your org requires D360 to view the Salesforce Catalog.
5. After provisioning completes (this process can take time depending on the size of the org), return to Agentforce Vibes. Metadata Grounding is now available in the MCP Servers list.
6. An administrator must enable the MCP server from **Setup > MCP Servers** on the **Salesforce Servers** tab.
7. Verify that Metadata Grounding shows a connected status with available tools.
8. To confirm the server is working, try these prompts in Agentforce Vibes chat:

   - "Is there already a flow that creates a case?"
   - "Find a Lightning web component that displays account details."
   - "What fields does the Loyalty Transaction object have?"

   These examples use objects from a sample org. Substitute objects from your own org. For more example prompts, see [Salesforce Metadata Grounding MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/metadata-grounding.html).

## Considerations

- **This server requires Salesforce Catalog.** This server queries Salesforce Catalog, which must be active in your org. If the server doesn't connect, verify Salesforce Catalog provisioning, server enablement in Setup, and your user's Customize Application permission. For troubleshooting, see [Salesforce Catalog Considerations](https://help.salesforce.com/s/articleView?id=data.c360_a_sf_catalog&type=5).
- **The server is read-only.** The Metadata Grounding server can't create, change, or delete metadata.
- **Results reflect the Catalog index, not the live org.** Changes to your org's metadata can take time to appear in search results.

## Limitations

- **Developer Edition Orgs with Namespaces.** If namespaces are enabled, Salesforce Catalog isn't available in Developer Edition orgs. When namespaces are on, search indexes don't work. See [Salesforce Catalog Considerations](https://help.salesforce.com/s/articleView?id=data.c360_a_sf_catalog&type=5).


## See Also

[Salesforce Metadata Grounding MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/metadata-grounding.html)

[Salesforce Catalog](https://help.salesforce.com/s/articleView?id=data.c360_a_salesforce_catalog.htm&type=5)

[Turn On Salesforce Catalog](https://help.salesforce.com/s/articleView?id=data.c360_a_sf_catalog_enable.htm&type=5).
