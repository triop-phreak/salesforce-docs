---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0854e6a81723433e61df6514e4dc2e67cf3f7030d8ed8412b03a28da382fa9e
title: Connect Your AI App to Marketing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_apps_headless_mktg_connect_agents.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_headless_mktg_connect_agents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1641561f97dadd3c28f5fbc1667444679ac464f3a4da8f2dbbe0ff8842dd7562
description: Connect your preferred AI interface to your Marketing Cloud account through a Model Context Protocol (MCP) server. An MCP server is a standardized way of connecting an AI agent to a platform such as Salesforce. It translates natural language into commands that run on the connected platform.
products:
  - Marketing
release: "264"
---
# Connect Your AI App to Marketing Cloud

Connect your preferred AI interface to your Marketing Cloud account through a Model Context Protocol (MCP) server. An MCP server is a standardized way of connecting an AI agent to a platform such as Salesforce. It translates natural language into commands that run on the connected platform.

To set up headless marketing, you need access to a client that serves as your interface to the AI agent. Many companies have preferred interfaces for interacting with AI agents, so consult your IT or Security team if you're unsure. The client that you use must support MCP server connections. These Salesforce apps support MCP server connections:

- [Slack](https://slack.com)
- [Agentforce Vibes](https://www.salesforce.com/agentforce/developers/vibe-coding/)

These third-party apps also support MCP connections:

- [ChatGPT](https://chatgpt.com)
- [Gemini CLI](https://geminicli.com)
- [Claude Code and Claude Desktop](https://claude.ai)
- [Teams](https://www.microsoft.com/en-us/microsoft-teams)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_apps_central-264-0-0-production-enus/c15e62d2-bda5-4247-9e2b-8b13a2190c58/images/icon_note.png)

Note The AI clients in this list are third-party products that Salesforce doesn't own or support. Before you connect any external tool to a Salesforce environment, review your company's policies for data handling, security, and AI tool usage.

For more information about connecting Salesforce MCPs to AI apps, see [Connecting an MCP Client](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/client-connection-overview.html).

Connect your AI app to the MCP servers for your Marketing Cloud products.

Depending on which Marketing Cloud products your company uses, you might connect to more than one MCP server. This table lists the MCP connections that each Marketing Cloud product uses. If you use more than one Marketing Cloud product, connect to the MCP servers listed for each product. Use the links to find setup information for each MCP server in your preferred AI app.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d570e102">If You use…</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d570e105">Connect to…</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="If You use…" class="slds-cell-wrap" style="vertical-align:top;" headers="d570e102 ">Marketing Cloud Next</td>

              <td data-label="Connect to…" class="slds-cell-wrap" style="vertical-align:top;" headers="d570e105 "><a href="https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html" target="_blank">Headless 360 MCP</a></td>

            </tr>
            <tr class="">
              <td data-label="If You use…" class="slds-cell-wrap" style="vertical-align:top;" headers="d570e102 ">Marketing Cloud Engagement</td>

              <td data-label="Connect to…" class="slds-cell-wrap" style="vertical-align:top;" headers="d570e105 "><a href="https://developer.salesforce.com/docs/marketing/mce-mcp" target="_blank">Marketing Cloud Engagement MCP</a></td>

            </tr>
            <tr class="">
              <td data-label="If You use…" class="slds-cell-wrap" style="vertical-align:top;" headers="d570e102 ">Marketing Cloud Engagement+</td>

              <td data-label="Connect to…" class="slds-cell-wrap" style="vertical-align:top;" headers="d570e105 ">
                <p><a href="https://developer.salesforce.com/docs/marketing/mce-mcp" target="_blank">Marketing Cloud Engagement MCP</a></p>
                <p style="margin-bottom:0;"><a href="https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html" target="_blank">Headless 360 MCP</a></p>
              </td>

            </tr>

            <tr class="">
              <td data-label="If You use…" class="slds-cell-wrap" style="vertical-align:top;" headers="d570e102 ">Loyalty Management</td>

              <td data-label="Connect to…" class="slds-cell-wrap" style="vertical-align:top;" headers="d570e105 "><a href="https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html" target="_blank">Headless 360 MCP</a></td>

            </tr>
            <tr class="">
              <td data-label="If You use…" class="slds-cell-wrap" style="vertical-align:top;" headers="d570e102 ">Salesforce Personalization</td>

              <td data-label="Connect to…" class="slds-cell-wrap" style="vertical-align:top;" headers="d570e105 "><a href="https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html" target="_blank">Headless 360 MCP</a></td>

            </tr>
            <tr class="">
              <td data-label="If You use…" class="slds-cell-wrap" style="vertical-align:top;" headers="d570e102 ">Marketing Intelligence</td>

              <td data-label="Connect to…" class="slds-cell-wrap" style="vertical-align:top;" headers="d570e105 ">
                <p><a href="https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html" target="_blank">Headless 360 MCP</a></p>
                <p style="margin-bottom:0;"><a href="https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/tableau-next.html" target="_blank">Tableau Next MCP</a></p>
              </td>

            </tr>
            <tr class="">
              <td data-label="If You use…" class="slds-cell-wrap" style="vertical-align:top;" headers="d570e102 ">Marketing Cloud Intelligence (formerly Datorama)</td>

              <td data-label="Connect to…" class="slds-cell-wrap" style="vertical-align:top;" headers="d570e105 "><a href="https://help.salesforce.com/s/articleView?id=mktg.dato_query_data_with_mcp_server.htm&amp;language=en_US" target="_blank">Marketing Cloud Intelligence MCP</a></td>

            </tr>
            <tr class="">
              <td data-label="If You use…" class="slds-cell-wrap" style="vertical-align:top;" headers="d570e102 ">Contentful</td>

              <td data-label="Connect to…" class="slds-cell-wrap" style="vertical-align:top;" headers="d570e105 "><a href="https://www.contentful.com/developers/docs/tools/mcp-server/" target="_blank">Contentful MCP</a></td>

            </tr>
            <tr class="">
              <td data-label="If You use…" class="slds-cell-wrap" style="vertical-align:top;" headers="d570e102 ">Palmata</td>

              <td data-label="Connect to…" class="slds-cell-wrap" style="vertical-align:top;" headers="d570e105 "><a href="https://docs.palmata.ai/mcp/connect-your-tools/" target="_blank">Palmata MCP</a></td>

            </tr>
          </tbody>
        </table>

#### See Also

- [_Salesforce Developers_: MCP Server for Marketing Cloud Engagement](https://developer.salesforce.com/docs/marketing/mce-mcp/guide/mce-mcp.html)
- [_Salesforce Developers_: Salesforce Hosted MCP Servers](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/overview)