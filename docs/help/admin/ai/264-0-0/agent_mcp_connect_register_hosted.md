---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70df6f04b11f88567ddf8b1c7bf845b6023ac0a85685e712c24a8fb6a3c4d149
title: Register a Salesforce-Hosted MCP Server in Agentforce Registry
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_mcp_connect_register_hosted.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_mcp_connect_register_hosted.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89cf83c71b3e7fe7401f555114199578f3f5f0f1da875fd3b0d411d63ed85332
description: Add a Salesforce-hosted MCP server in API Catalog, then register it in Agentforce Registry so that your agents can access its tools.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Register a Salesforce-Hosted MCP Server in Agentforce Registry

Add a Salesforce-hosted MCP server in API Catalog, then register it in Agentforce Registry so that your agents can access its tools.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d192881e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d192881e78 ">To register an MCP server:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d192881e78 ">Manage AI Agents AND <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;type=5&amp;language=en_US" target="_blank">the required permissions for your agent
                type</a></td>

          </tr>
        </tbody>
      </table>

1. In API Catalog, add the Salesforce-hosted MCP server (standard or custom), add the tools you want, and activate it. See [Create Custom Salesforce MCP Servers in API Catalog](https://help.salesforce.com/s/articleView?id=platform.api_catalog_create_custom_salesforce_mcp_servers.htm&type=5&language=en_US).
2. From Setup, in the Quick Find box, enter Agentforce, and then select **Agentforce Registry**.
3. In Agentforce Registry, select **New** and add the Salesforce-hosted MCP server.
4. [Allowlist](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_registration_manage_allowlist.htm&type=5&language=en_US) the tools you want Agentforce to use. Select from the tools that you added in API Catalog.
5. Finally, in Agentforce Builder, [add those actions to a subagent from the assets list](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_tool_action_add.htm&type=5&language=en_US), the same way you add any other Salesforce action.