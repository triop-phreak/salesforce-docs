---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ddbeb70bad2c2bcf31aa0d500b18f13c4405d72000241295ed8b6db59caf90c4
title: Activate MCP Servers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/hosted-mcp-servers/hosted-mcp-servers/guides/setup/activate-mcp-servers.md
canonical_url: https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/activate-mcp-servers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 194bc3092e04101f3beb054ec4188d173a8a8ae292dd5083304034079c667fa2
products:
  - Salesforce Platform
---
# Activate MCP Servers

MCP servers are disabled in your org by default and must be enabled by an administrator before clients can connect. This is a security measure — capabilities that expose org data to external systems require an intentional administrator action to activate.

> **Warning:** If you don't enable your MCP servers, clients will not be able to connect, even with correct authentication.

> **Note:** In a production org, you can activate the Salesforce MCP Server and the Metadata Grounding MCP Server only if usage-based billing is enabled. To try these servers without usage-based billing, activate them in a sandbox or other non-production org.

## Enable Servers

1. From Setup, in the Quick Find box, enter **MCP Servers**, and then select **MCP Servers** under API Catalog.

2. Review the list of available servers.

3. Enable the servers your team needs by toggling them on.

> **Note:** It can take up to 2 minutes for a server to become active after you enable it.

## Next Steps

After enabling your MCP servers, proceed to [connect your MCP client](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/client-connection/client-connection-overview.md).
