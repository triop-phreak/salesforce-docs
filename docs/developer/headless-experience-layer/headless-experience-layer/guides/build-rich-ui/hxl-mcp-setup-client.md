---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e7515b0bddcc26f4c5f5a88d9d5c874a316f49d0dad982108f3b03b8d945dd3
title: Connect Your MCP Client to Your Org
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/guides/build-rich-ui/hxl-mcp-setup-client.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/guide/hxl-mcp-setup-client.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 63f06088ef45ab4d0483d6a7eeb4640a6546ede80b93ddf9a14bb42eb780ddbd
products:
  - Salesforce Platform
---
# Connect Your MCP Client to Your Org

The process for connecting Model Context Protocol (MCP) clients to use your HXL widget differs depending on the client.

## Connect Claude Desktop or ChatGPT

To connect Claude Desktop, see [Configure Claude](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/claude.html). To connect ChatGPT, see [Configure ChatGPT](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/chatgpt.html).

**important:** Custom MCP server URLs include `/custom/` before the server name, such as `https://api.salesforce.com/platform/mcp/v1/custom/HotelInfoMCPServer`. Use the MCP server URL when you [create your custom MCP server](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-mcp-server.md).

## Connect Slackbot

To render your widget in Slackbot, add and configure your custom Salesforce MCP server in Slack.

For complete details, see [Connect Slackbot to Salesforce with MCP](https://slack.com/help/articles/52462858006675-Connect-Slackbot-to-Salesforce-with-MCP).

**note:** HXL widgets don't currently render using [Block Kit for Slackbot](https://docs.slack.dev/block-kit/). Block Kit extends the [MCP Apps protocol](https://modelcontextprotocol.io/extensions/apps/overview) so MCP servers can return native Slack Block Kit JSON when Slackbot is the client.

## Test the Widget on Your MCP Client

After you connect your MCP client to your org, test that the widget renders the data correctly by running a prompt that invokes it. Each client is different, though most have a chatbot window or UI element where you can enter a prompt.

For example, to see the hotel info widget in action, try this prompt:

_Tell me about the Four Seasons Resort in Maui._

**warning:** If you update your widget in your org after you've rendered it on an MCP client, it can take a while for the updated widget to refresh on the MCP client.

For more robust testing, check out [MCPJam](https://www.mcpjam.com/) which helps you test, debug, and evaluate MCP servers, MCP apps, and ChatGPT apps.

## See Also

- [Salesforce Dev Blog: Connect Claude with Salesforce Hosted MCP Servers](https://developer.salesforce.com/blogs/2026/05/connect-claude-with-salesforce-hosted-mcp-servers)
- [Salesforce Hosted MCP Servers](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/hosted-mcp-servers-overview.html)
- [Expose HXL Widgets to Slackbot with a Custom MCP Server](https://developer.salesforce.com/blogs/2026/11/expose-hxl-widgets-slackbot-custom-mcp-server)
- [Connecting an MCP Server to the Slackbot MCP Client](https://docs.slack.dev/ai/slackbot-mcp-client/)
- [Set up Slackbot in Salesforce](https://slack.com/help/articles/55298459824659-Set-up-Slackbot-in-Salesforce)
