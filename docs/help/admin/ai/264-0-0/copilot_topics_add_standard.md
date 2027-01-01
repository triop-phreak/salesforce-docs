---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01268565c36505450f6b033597ccfdd2521db9ad038740f1cad53a5953c1cb48
title: Add a Subagent from the Asset Library in the Legacy Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_topics_add_standard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_topics_add_standard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e415304bed9c1d6d423cc7cafbaeb52718e301c2af30f9e70f80853674810e6
description: With standard subagents, your agents can start handling common business use cases quickly. You can create subagents and actions that are tailored to your business needs. When you add these subagents and actions to an agent, the agent gets its own, independent copy. Changes to template subagents and actions within the Asset Library aren't automatically sync'd to subagents and actions within your agent. Changes made to one agent's subagents or actions don't affect another agent's subagents or actions.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Add a Subagent from the Asset Library in the Legacy Builder

With standard subagents, your agents can start handling common business use cases quickly. You can create subagents and actions that are tailored to your business needs. When you add these subagents and actions to an agent, the agent gets its own, independent copy. Changes to template subagents and actions within the Asset Library aren't automatically sync'd to subagents and actions within your agent. Changes made to one agent's subagents or actions don't affect another agent's subagents or actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58147e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58147e72 ">To assign a standard subagent to an agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58147e72 ">Manage AI Agents AND <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;type=5&amp;language=en_US" target="_blank">the required permissions for your agent
                type</a></td>

          </tr>
        </tbody>
      </table>

1. From the Agentforce Agents Setup page, launch your agent in Agentforce Builder.
2. If your agent is active, [deactivate it](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&release=264.0.0&type=5 "Activate your agent to make it available to your customers or employees. When an agent is deployed to one or more channels, including the Agentforce panel, activating the agent makes it immediately available to your users.").
3. From the sidebar, select **Subagents**.
4. On the Subagents panel, click **New**, and then select **Add from Asset Library**.
5. Select one or more standard subagents you want to add to your agent, and then click **Finish**.

The subagents you’ve added are assigned to your agent and visible on the Subagents panel in Agentforce Builder. To test your new subagent, restart the preview conversation to apply your changes.

After you've added your subagent to your agent, you can [create a new version and edit any subagent fields or add or remove subagent actions](https://help.salesforce.com/s/articleView?id=ai.copilot_topics_edit.htm&release=264.0.0&type=5 "Edit an out-of-the-box subagent to make sure it meets the needs of your specific use case and respects the right guardrails for your business."). Your changes apply to a single agent.

#### See Also

- [Standard Agent Topic Reference](https://help.salesforce.com/s/articleView?id=ai.copilot_topics_ref.htm&release=264.0.0&type=5 "Standard topics are topics available out of the box in the asset library. Many standard topics are available to all users who have permission to access Einstein Copilot. Some standard topics are built to work with specific clouds or licenses, so they require another license or permission.")