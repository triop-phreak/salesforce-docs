---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 794af19c7a8123c075de4fc084473899053351be4520b54489f726aa9d3491c6
title: Remove an MCP Tool Action from an Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_mcp_tool_action_remove.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_mcp_tool_action_remove.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a60585769c475e5326fbbe48d8b0cafe401dcc09fdf1dbd03356b13b5c4e6c7
description: Delete the agent action that references an MCP tool to remove your agent’s access.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Remove an MCP Tool Action from an Agent

Delete the agent action that references an MCP tool to remove your agent’s access.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d216104e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d216104e78 ">To manage agent actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d216104e78 ">Manage AI Agents AND <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;type=5&amp;language=en_US" target="_blank">the required permissions for your agent
                type</a></td>

          </tr>
        </tbody>
      </table>

To make changes to your agent, it must be in a draft state. If you want to make changes to a committed agent, [create a new draft of your agent](https://csqa6sb1.help.sfdc.sh/s/articleView?id=ai.agent_versions_draft.htm&type=5).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note

These steps cover how to remove an action from your agent in Canvas view, but there are a few ways to remove an action in Agentforce Builder.

- Ask Agent Optimizer to remove an action for you.
- Remove the action in Script view.

1. From the Agents list in the Agentforce Studio app, open the agent you want to remove an action from.
2. In the Explorer panel, expand the subagent you want to remove the action from.
3. Hover over the name of the action you want to remove and click ![Ellipsis menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_builder_ellipsis_menu.png). Then click **Delete**.
4. Open the subagent you removed the action from and delete all references to the action.
5. Save your changes.

The agent action that references the MCP tool is still available to add to agents in the asset library.