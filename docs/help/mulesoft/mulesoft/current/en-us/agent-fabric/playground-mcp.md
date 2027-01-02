---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a09bd529bd8604329412e255f409437b32dad70df57bec362798aecf85dde31d
title: Explore MCP Server Tools in the MCP Playground
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/agent-fabric/playground-mcp.md
canonical_url: https://docs.mulesoft.com/agent-fabric/playground-mcp
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fb11bafe5ce34988175db4e5956c63442e1b7c7d79e9493c0135934918d28bbf
description: MuleSoft Documentation Site
products:
  - Agent Fabric
latest: true
---
---
product: Agent Fabric
keywords: mcp server playground, test mcp server, mcp tools, tool invocation, enhanced experience
---

# Explore MCP Server Tools in the MCP Playground

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use the MCP server playground to understand what an MCP server does and how it behaves without
connecting it to an external tool such as Postman, the MCP Inspector, or Claude Desktop. Instead of
reading only the overview and documentation, you explore the server’s tools, invoke them, and see
what they return, directly on the service detail page.

## Before You Begin

Before getting started, make sure you have:

- An Anypoint Platform account.

- One of these permissions:

  - Exchange: Exchange Viewer

  - Exchange: Exchange Contributor

  - Exchange: Exchange Administrator

  For more information, see [Agent Fabric Permissions](https://docs.mulesoft.com/agent-fabric/get-started#permissions).

## Open the MCP Server Playground

1.  In **Portfolio**, open the **MCP Servers** catalog and select the MCP server you want to test.

2.  On the service detail page, select the **Playground** tab.

## Inspect and Invoke Tools

The playground lists the tools inside the MCP server so you can explore each tool’s functionality
and description.

1.  In the tool list, select the tool you want to test.

2.  If you aren’t already authenticated to the MCP server, configure authentication. If you’re
    already authenticated, you don’t need to authenticate again.

3.  Configure the tool’s parameters in form or JSON format.

4.  (Optional) Copy the request snippet, which reflects your configuration.

5.  Select **Execute** to invoke the tool.

6.  Review the response, including the status code and the full JSON response body.

If required parameters are missing or validation fails, the playground shows an error or an
explanation of the failure.

## See Also

- [Test Services with Playgrounds](https://docs.mulesoft.com/agent-fabric/playground-overview)

- [Test APIs in the API Playground](https://docs.mulesoft.com/agent-fabric/playground-api)

- [Create MCP Servers with MCP Bridge](https://docs.mulesoft.com/agent-fabric/services-create-mcp-server)

- [View Service Details in the Portfolio](https://docs.mulesoft.com/agent-fabric/services-view-details)

- [Connect the Enhanced Experience to Claude Desktop](https://docs.mulesoft.com/agent-fabric/claude-desktop-connect)
