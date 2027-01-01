---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 483dd7dd756e7d4d62751181f3455da71b812a4c6eeb0ca6e5bbf032ed727823
title: Remove a Subagent from an Agent in the Legacy Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_topics_remove.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_topics_remove.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 370ee4437233753a17f3b6ebd0fb17d27aa599d1ab0304006e2f5b00fdd8e588
description: As needed, make sure that your agent continues to deliver helpful and relevant responses by removing subagents you no longer need.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Remove a Subagent from an Agent in the Legacy Builder

As needed, make sure that your agent continues to deliver helpful and relevant responses by removing subagents you no longer need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d134755e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d134755e80 ">To remove a standard subagent for an agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d134755e80 ">Manage AI Agents AND <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;type=5&amp;language=en_US" target="_blank">the required permissions for your agent
                type</a></td>

          </tr>
        </tbody>
      </table>

Standard subagents that you remove from an agent remain in the Asset Library and can be re-added to the agent later. Custom subagents that you remove from an agent are permanently deleted and can’t be restored. If the removed subagent is a customized version of a standard subagent, the customizations are deleted and only the standard version remains.

1. From the Agentforce Agents Setup page, launch the agent you want to use with a customized subagent in Agentforce Builder.
2. If your agent is active, [deactivate it](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&release=264.0.0&type=5 "Activate your agent to make it available to your customers or employees. When an agent is deployed to one or more channels, including the Agentforce panel, activating the agent makes it immediately available to your users.").
3. From the sidebar, select **Subagents**.
4. From the dropdown list next to the subagent you want to remove, select **Remove from Agent**.
    
    Your change is saved automatically.
5. To test your changes, restart the preview conversation.