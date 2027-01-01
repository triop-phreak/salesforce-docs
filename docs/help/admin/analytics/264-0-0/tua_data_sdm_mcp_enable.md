---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2603168b9495a49b9de4d2f64f3430c2fadb76b22d854f798d53d65b860d50a8
title: Enable Tableau Next Model Context Protocol (MCP) Server
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_sdm_mcp_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_mcp_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 173bd9448362d9514bd5f97d452c13d43606cbf7c338101b33ae68e3dcc3f709
description: Use the workflow to enable the Tableau Next Model Context Protocol (MCP) Server
products:
  - Tableau Next
release: "264"
---
# Enable Tableau Next Model Context Protocol (MCP) Server

Use the workflow to enable the Tableau Next Model Context Protocol (MCP) Server

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51216e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51216e56 ">To add MCP servers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51216e56 ">Tableau Next Admin</td>

          </tr>
        </tbody>
      </table>

To use Tableau Next MCP Server, your environment should meet these requirements:

- Feature Enablement: Tableau Agent with the Data Analysis subagent enabled in your Salesforce org, so it can use the query\_semantic\_data tool.

#### See Also

- [_Salesforce Help:_ Agent Analytics](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics.htm&language=en_US)
- [Configure the Service Agent Analytics Semantic Model and Metrics](https://help.salesforce.com/s/articleView?id=analytics.tua_create_service_agent_analytics_sdm.htm&release=264.0.0&type=5 "The Tableau Next Service Agent Model and Metrics template is designed to enhance service agent performance and conversation metric tracking. It helps you optimize agents by providing a tailored set of data. The template installs the semantic model, 14 pre-configured metrics, and over 30 calculated fields. These insights offer a detailed analysis of agent sessions across various dimensions, enabling data-driven decisions, improving agent quality, and identifying specific areas for agent improvement.")

## Step 1: Configure MCP on Salesforce Settings

Watch this 3-minute video to see how to enable the Tableau Next MCP Server. You can also follow the written steps.

Before you connect an AI agent, follow the [instructions](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide#getting-started) in the Salesforce Hosted MCP Servers developers site.

## Step 2: Configure the MCP Client

Watch this 3-minute video or follow the written steps to connect Tableau Next MCP to Claude Desktop.

Add the MCP server name and URL and your External Client, such as Claude, Cursor, or ChatGPT. Refer to : [Connecting an MCP Client](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/client-connection-overview.html) for specific server names and URLs for the client you are configuring.

After connecting the server, verify the integration by asking a discovery question in your AI client. Use a prompt that targets your metadata to ensure the server can communicate with your Salesforce org.

**Sample Prompt**:

- "What semantic models are available in my Tableau Next environment?"

**Expected Result**:

- The AI agent lists your available semantic models using the metadata discovery tools provided by the server.

**Sample prompt**:

- Ask about your data from the AI client, or use Tableau Agent with the Data Analysis subagent in the Salesforce UI.

**Excepted result**:

- You should get the same answer to that question from both Tableau Agent with the Data Analysis subagent and the AI client.