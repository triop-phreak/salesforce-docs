---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ffd153d1b9dc7db3a85883e60ee315d8e02a69fa31bf42cf3dd4178c4ecd39b
title: Edit a Standard Subagent in the Legacy Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_topics_edit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_topics_edit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1785763dc1e9c963029e2408c06c978ae9f65b0f5d9f1f16a01ea734852353ba
description: Edit an out-of-the-box subagent to make sure it meets the needs of your specific use case and respects the right guardrails for your business.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Edit a Standard Subagent in the Legacy Builder

Edit an out-of-the-box subagent to make sure it meets the needs of your specific use case and respects the right guardrails for your business.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d148954e76">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d148954e76 ">To edit a standard subagent for an agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d148954e76 ">Manage AI Agents AND <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;type=5&amp;language=en_US" target="_blank">the required permissions for your agent
                type</a></td>

          </tr>
        </tbody>
      </table>

Before you begin, [add the subagent you want to customize to an agent](https://help.salesforce.com/s/articleView?id=ai.copilot_topics_add_standard.htm&release=264.0.0&type=5 "With standard subagents, your agents can start handling common business use cases quickly. You can create subagents and actions that are tailored to your business needs. When you add these subagents and actions to an agent, the agent gets its own, independent copy. Changes to template subagents and actions within the Asset Library aren't automatically sync'd to subagents and actions within your agent. Changes made to one agent's subagents or actions don't affect another agent's subagents or actions.").

1. From the Agentforce Agents Setup page, launch the agent you want to use with a customized subagent in Agentforce Builder.
2. If your agent is active, [deactivate it](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&release=264.0.0&type=5 "Activate your agent to make it available to your customers or employees. When an agent is deployed to one or more channels, including the Agentforce panel, activating the agent makes it immediately available to your users.").
3. From the left rail, select **Subagents**.
4. From the This Agent’s Subagents tab, select the subagent you want to edit.
5. To edit the subagent configuration, from the Subagent Configuration tab, edit the subagent fields you want to customize.
6. You can reorder the subagent instruction fields so that they are read in a specific order as well.
    
    To learn more about these fields, see [Agent Subagents](https://help.salesforce.com/s/articleView?id=ai.copilot_topics.htm&release=264.0.0&type=5 "A subagent is a particular job an agent can do and an essential element of an agent’s reasoning. A subagent contains actions, which are the tools available for the job, and instructions, which tell the agent how to make decisions. Collectively, the subagents assigned to your agent define the capabilities your agent can handle. Salesforce provides a library of standard subagents for common use cases, and you can create custom subagents to meet your users’ specific business needs.").
7. To add an action to your subagent, from the This Subagent’s Actions tab, click **New**. Create a custom agent action, or select the action or actions you want to add to your agent.
8. To remove an action from your subagent, from the This Subagent’s Actions tab, click the dropdown next to the action you want to remove, and then click **Remove from Agent**.
9. Save your changes. Your changes apply only to this agent and agent version.

The subagent you customized is assigned to your agent and replaces the original version. To test your new version, restart the preview conversation to apply your changes.

To revert your subagent to the original version from the asset library, from the left rail, select **Subagents**. From the This Agent’s Subagents tab, click the dropdown menu next to your customized subagent and select **Revert to Original**.

#### See Also

- [Standard Agent Topic Reference](https://help.salesforce.com/s/articleView?id=ai.copilot_topics_ref.htm&release=264.0.0&type=5 "Standard topics are topics available out of the box in the asset library. Many standard topics are available to all users who have permission to access Einstein Copilot. Some standard topics are built to work with specific clouds or licenses, so they require another license or permission.")
- [Editing Standard Agent Action Reference Actions](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_edit_reference.htm&release=264.0.0&type=5 "Customize the behavior of some standard agent actions by editing the underlying flow or prompt template.")