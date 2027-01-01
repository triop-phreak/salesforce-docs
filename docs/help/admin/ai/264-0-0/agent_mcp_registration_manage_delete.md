---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 497d166d60804a6214100c61e986a760fc7085754552cabda5ce5413914f4ffe
title: Delete an MCP Server Registration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_mcp_registration_manage_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_mcp_registration_manage_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f98a52869ea3953a5b9e148448d1dc818d09875ff84b3e85725c389576b3beb
description: Delete your server from Agentforce Registry to remove the connection to the server from Salesforce.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Delete an MCP Server Registration

Delete your server from Agentforce Registry to remove the connection to the server from Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d85739e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85739e78 ">To manage MCP server registrations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85739e78 ">Manage AI Agents AND <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;type=5&amp;language=en_US" target="_blank">the required permissions for your agent
                type</a></td>

          </tr>
        </tbody>
      </table>

Before you delete an MCP server registration, [remove the associated agent agent action from all subagents and agents](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_tool_action_remove.htm&release=264.0.0&type=5 "Delete the agent action that references an MCP tool to remove your agent’s access.") and [delete the it from the asset library](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_tool_action_delete.htm&release=264.0.0&type=5 "Delete an agent action that references an MCP tool from the asset library so it can’t be added to any agents. When you delete an agent action from the asset library, the action is still available in any subagents and agents you’ve already added it to. We recommend removing the action from any agents before deleting it from the asset library.").

1. From Setup, in the Quick Find box, enter Agentforce, and then select **Agentforce Registry**.
2. Click the name of the server that you want to delete, and then click **Delete**.
3. Click **Confirm**.