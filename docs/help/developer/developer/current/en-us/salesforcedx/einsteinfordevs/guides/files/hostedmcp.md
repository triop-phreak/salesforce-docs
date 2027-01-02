---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b28b2e787574e20a8b0577c6c61c33117cec5635cabc5a82760e928ea9257970
title: Salesforce Hosted MCP Servers in Agentforce Vibes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/einsteinfordevs/guides/files/hostedmcp.md
canonical_url: https://developer.salesforce.com/docs/platform/einstein-for-devs/guide/hostedmcp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ecf8e9a9a90983cf26d9ceb86a504185817820eeacc6bb81b8b01da09301e91e
---
# Salesforce Hosted MCP Servers in Agentforce Vibes

Salesforce hosted Model Context Protocol (MCP) servers let Agentforce Vibes connect to remote Salesforce capabilities without relying only on local MCP services.
In Agentforce Vibes, these hosted servers are available out-of-the-box after your admin has enabled them in your org.
This simplifies onboarding and reduces manual setup for common MCP use cases.

To see the list of hosted MCP servers in Agentforce Vibes, click the `☰` icon on the top right and then click the **Configure** tab.

## Add a Salesforce Hosted MCP Server

1. Open `ad4_mcp_settings.json` using one of these methods:

   - Click the MCP icon in Agentforce Vibes, then click the Settings icon.
   - Click the **Remote Servers** tab in the MCP panel.
   - Click the **Explore your MCP servers and connected tools** link on the Let's Vibe chat panel.
   - Click **Configure MCP Servers**.

2. Add an entry for each hosted server you want to enable.

```
{
  "server-name": {
    "disabled": false,
    "timeout": 600,
    "type": "streamableHttp",
    "url": "https://api.salesforce.com/platform/mcp/v1-beta.2/platform/name-of-mcp-server-in-the-org"
  }
}
```

3. Replace `server-name` and `name-of-mcp-server-in-the-org` with the actual MCP server names from the available servers list.  
   Save `ad4_mcp_settings.json` and reload Agentforce Vibes to activate the connection.

## See Also

[Salesforce Hosted MCP Servers](https://developer.salesforce.com/docs/platform/hosted-mcp-servers)

[Create an External Client App](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/create-external-client-app.html)
