---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bfcf24c781d785a7eb338833f18952b4540aa028a004ed0d7ff2384412f5515
title: View Agents That Use an External MCP Server
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/api_catalog_view_agents_that_use_mcp_server.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.api_catalog_view_agents_that_use_mcp_server.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a2c534eee1b0e69e8e149641b9070a8efc0946a166d86df8f14056deec368ea
description: See which Agentforce agents use tools from an external MCP server. Open an agent from the Usage tab to review it in Agentforce Studio.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# View Agents That Use an External MCP Server

See which Agentforce agents use tools from an external MCP server. Open an agent from the Usage tab to review it in Agentforce Studio.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d114996e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114996e68 ">To access API Catalog:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114996e68 ">
              <p>Available to Salesforce admins by default.</p>
              <p style="margin-bottom:0;">For other users, View Setup</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114996e68 ">To view agents that use an external MCP server:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114996e68 ">Manage AI Agents</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter API Catalog, and then select **MCP Servers**.
2. Select the **External Servers** tab.
3. Select an external MCP server.
4. Select the **Usage** tab.
    
    The **Agents** table lists every agent that uses a tool from this server.
5. Click an agent name to open it in Agentforce Studio.