---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6dae85c025d4d7572f6b762d2a775b8d9cfef737075c49a518726c9b8d02aa2
title: Delete an MCP Tool Action from the Asset Library
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_mcp_tool_action_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_mcp_tool_action_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da755622707c2e57312d159bb29a673bf7f05d9b7cb0e29ab2def4f8406fa104
description: Delete an agent action that references an MCP tool from the asset library so it can’t be added to any agents. When you delete an agent action from the asset library, the action is still available in any subagents and agents you’ve already added it to. We recommend removing the action from any agents before deleting it from the asset library.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Delete an MCP Tool Action from the Asset Library

Delete an agent action that references an MCP tool from the asset library so it can’t be added to any agents. When you delete an agent action from the asset library, the action is still available in any subagents and agents you’ve already added it to. We recommend removing the action from any agents before deleting it from the asset library.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d125544e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d125544e78 ">To manage agent actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d125544e78 ">Manage AI Agents AND <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;type=5&amp;language=en_US" target="_blank">the required permissions for your agent
                type</a></td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Agentforce, and then select **Agentforce Assets**.
2. From the Actions tab, click the dropdown menu next to the action you want to delete, and then select **Delete**.

To add the MCP tool action back to the asset library, [delete the associated server registration](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_registration_manage_delete.htm&release=264.0.0&type=5 "Delete your server from Agentforce Registry to remove the connection to the server from Salesforce."). Then [re-register the server, and allowlist the MCP tools](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_connect_register.htm&release=264.0.0&type=5 "Create a connection to a third-party Model Context Protocol (MCP) server. Allowlist the server tools that you want to use with your agents.") you want agents to be able to use.