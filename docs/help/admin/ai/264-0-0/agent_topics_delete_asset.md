---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 309d353dbf44140ea034e4eb4db22275eefb32f8912dcbca8e090270e1e06dcd
title: Delete a Subagent from the Asset Library
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_topics_delete_asset.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_topics_delete_asset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 600c3482f85ee32d913f39b44a2728ab12f14cdfd6d48d9aabd12e900157e26e
description: Delete a custom subagent from the asset library when you no longer want it to be available to add to your agents. You can’t delete a standard subagent from the asset library.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Delete a Subagent from the Asset Library

Delete a custom subagent from the asset library when you no longer want it to be available to add to your agents. You can’t delete a standard subagent from the asset library.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Beginning in April 2026, agent topics are now called subagents. There are no changes to functionality. During this transition, you may see a mix of the new and previous terms in our documentation.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d192337e78">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d192337e78 ">To delete a subagent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d192337e78 ">Manage AI Agents AND <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;type=5&amp;language=en_US" target="_blank">the required permissions for your agent
                type</a></td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Agentforce Assets, and then select **Agentforce Assets**.
2. From the Subagents tab, click the dropdown menu next to the subagent you want to delete. Then select **Delete**.

Your subagent is deleted from the asset library. Any actions included in the subagent aren’t automatically deleted from the asset library. If you added the subagent to an agent from the asset library, an independent copy of that subagent was added to the agent. Deleting the subagent from the asset library doesn’t remove the subagent or any of its associated actions from agents it was added to.