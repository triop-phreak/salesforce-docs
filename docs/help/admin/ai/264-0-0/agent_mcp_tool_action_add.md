---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 719db7a8de2219a6b61edb956fcb4cb11a0848bb83638a61726c57c4ef0983dd
title: Add an MCP Tool Action to Your Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_mcp_tool_action_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_mcp_tool_action_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c11cf9f9e001fb9b29857f5ceabb2570f829577ec5816c0bc0fc883071e9746
description: Add the agent action that references your MCP tool to an agent from the asset library, so your agent can call the tool in conversation.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Add an MCP Tool Action to Your Agent

Add the agent action that references your MCP tool to an agent from the asset library, so your agent can call the tool in conversation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d101303e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101303e78 ">To manage agent actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101303e78 ">Manage AI Agents AND <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;type=5&amp;language=en_US" target="_blank">the required permissions for your agent
                type</a></td>

          </tr>
        </tbody>
      </table>

If you haven’t already, [register an MCP server and allowlist the tools you want to use with your agent](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_connect_register.htm&release=264.0.0&type=5 "Create a connection to a third-party Model Context Protocol (MCP) server. Allowlist the server tools that you want to use with your agents.").

To make changes to your agent, it must be in a draft state. If you want to make changes to a committed agent, [create a new draft of your agent](https://help.salesforce.com/s/articleView?id=ai.agent_versions_draft.htm&release=264.0.0&type=5 "Create multiple versions of an agent to seamlessly iterate on your agent’s design. Create a version to experiment with different instructions, subagents, or actions and preserve your current configuration. Or create a version to save as a backup, so you can revert quickly.").

These steps cover how to add an MCP tool action to an existing subagent in your agent. If you want to use a new subagent with your MCP tool, see [Manage Subagents](https://help.salesforce.com/s/articleView?id=ai.agent_topics_manage.htm&release=264.0.0&type=5 "Add and remove subagents from your agent. Create custom subagents. Manage subagents in the asset library.").

1. From the Agents list in the Agentforce Studio app, open the agent you want to add an action to.
2. In the Explorer panel, hover over the subagent you want to add the action to, and then click ![Plus sign icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_builder_plus_icon.png).
3. Select **Add from Asset Library**.
4. Select one or more actions from the asset library to add to your subagent, and then save your changes.
    
    Agent actions that reference MCP tools follow the naming pattern “Tool Name ServerName” and are indicated by the ![MCP tool action icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_mcp_tool_action_icon.png) icon.
5. After you’ve added an MCP tool action to your subagent, add reasoning instructions to tell your agent how it should use the action.
6. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note

When you add an MCP tool action to your agent:

- The input and output labels for some data types (for example, numbers) may be replaced with the label “string.” This doesn’t affect your agent’s logic or reasoning, but for ease of use, we recommend replacing the labels with the original values from the MCP tool action in the asset library or the MCP tool input or output schema. A fix is on the way.
- The Reference Action Type field appears empty. The action can run without a reference action type, even though it’s identified as a required field, because the reference action is populated. If you click into or change the Reference Action Type field, the reference action is reset and can’t be manually reset to the MCP tool. In this case, remove the action from your agent and re-add it from the asset library. A fix is on the way.

Before committing and activating your agent, carefully test your agent to verify that your MCP tool action performs as expected. Adjust your reasoning instructions based on your results.

- **[MCP Tool Response Schemas and Agent Design](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_tool_action_design.htm&release=264.0.0&type=5)**  
    MCP server tools are added to your agent as agent actions that reference the server tool (MCP tool actions) and can be used just like other agent actions. However, not all valid MCP response schemas are fully supported in Agentforce Builder. As you build your agent, plan for differences in variable mapping, action chaining, and input and output rendering. Complex responses may require simpler agent design patterns.
- **[Remove an MCP Tool Action from an Agent](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_tool_action_remove.htm&release=264.0.0&type=5)**  
    Delete the agent action that references an MCP tool to remove your agent’s access.
- **[Delete an MCP Tool Action from the Asset Library](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_tool_action_delete.htm&release=264.0.0&type=5)**  
    Delete an agent action that references an MCP tool from the asset library so it can’t be added to any agents. When you delete an agent action from the asset library, the action is still available in any subagents and agents you’ve already added it to. We recommend removing the action from any agents before deleting it from the asset library.