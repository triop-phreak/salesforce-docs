---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d30332c735d5191b4777985536fbf180b117d2e9e831d7e6a159bf6226f6bede
title: Allow or Remove Access to MCP Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_mcp_registration_manage_allowlist.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_mcp_registration_manage_allowlist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27a03d9e7204d6c2167d37a2f57c3689321d6886d5081979cc96d69f14f73b0b
description: Add and remove MCP tools from your allowlist to manage access.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Allow or Remove Access to MCP Tools

Add and remove MCP tools from your allowlist to manage access.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d14510e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14510e78 ">To manage MCP server registrations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14510e78 ">Manage AI Agents AND <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;type=5&amp;language=en_US" target="_blank">the required permissions for your agent
                type</a></td>

          </tr>
        </tbody>
      </table>

Before you remove access to a tool in your server registration, [remove the associated agent agent action from all subagents and agents](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_tool_action_remove.htm&release=264.0.0&type=5 "Delete the agent action that references an MCP tool to remove your agent’s access.") and [delete the it from the asset library](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_tool_action_delete.htm&release=264.0.0&type=5 "Delete an agent action that references an MCP tool from the asset library so it can’t be added to any agents. When you delete an agent action from the asset library, the action is still available in any subagents and agents you’ve already added it to. We recommend removing the action from any agents before deleting it from the asset library.").

1. From Setup, in the Quick Find box, enter Agentforce, and then select **Agentforce Registry**.
2. Click the name of the server that you want to edit, and then on the Tools tab, click **Edit Tools**.
3. Add or remove server tools.
    
    Only allow tools you trust. Before allowlisting, carefully review tool names and descriptions to ensure you understand their function and scope. If you see a warning that one or more tool descriptions contain bidirectional or decorative Unicode characters, invisible characters, or multiple languages or scripts, these tools are considered high risk. Before allowlisting, copy and paste the tool descriptions into a text editor and manually review them.
4. Save your changes.