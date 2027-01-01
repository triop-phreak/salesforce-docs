---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7712a5e5d507408d904b77d896dac5d19365aead1378b693c43918c621ae243
title: Set Up Your Org for MCP Access
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/guides/build-rich-ui/hxl-mcp-setup-org.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/guide/hxl-mcp-setup-org.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88d1e1b2880f0d752dde4bc5af38ee676fd65881c531803be09ea38707ae9ee0
products:
  - Salesforce Platform
---
# Set Up Your Org for MCP Access

Before AI clients can connect to your Salesforce org through MCP, configure authentication and access. This one-time setup enables any MCP-compatible client to connect securely by using OAuth 2.0. If you're using an existing MCP server, you've likely already completed these tasks.

[Prepare Your org](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_org_prep.htm) and [register your agent](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_register_third_party_agents.htm) in the Headless Toolkit App. The Headless Toolkit App helps you manage the third-party agents that connect to your Salesforce org.

After you configure your org for MCP access, connect your MCP clients, such as Claude and Slackbot, to your org. Then test the widget. See [Connect Your MCP Client to Your Org](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-mcp-setup-client.md).

## See Also

- [Salesforce Hosted MCP Servers](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/hosted-mcp-servers-overview.html)
