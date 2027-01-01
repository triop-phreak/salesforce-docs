---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 443875128a436a16b6d92f9062b6ddc1f61e491694544d4d370a197643d4c234
title: Add a Subagent to Your Agent from the Asset Library
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_topics_add_asset.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_topics_add_asset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8554ba560e59e30b5ef4e8130e1925c07ebac0a4e070d315e72950dc75c95c83
description: Add a standard subagent to your agent to start from an example built to handle a common business use case. Or add a custom subagent that you built yourself. When you add a subagent to your agent from the asset library, a copy of the subagent is added to your agent.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Add a Subagent to Your Agent from the Asset Library

Add a standard subagent to your agent to start from an example built to handle a common business use case. Or add a custom subagent that you built yourself. When you add a subagent to your agent from the asset library, a copy of the subagent is added to your agent.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d106813e78">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106813e78 ">To add a subagent to an agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106813e78 ">Manage AI Agents AND <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;type=5&amp;language=en_US" target="_blank">the required permissions for your agent
                type</a></td>

          </tr>
        </tbody>
      </table>

To make changes to your agent, it must be in a draft state. If you want to make changes to a committed agent, [create a new draft](https://help.salesforce.com/s/articleView?id=ai.agent_versions_draft.htm&release=264.0.0&type=5 "Create multiple versions of an agent to seamlessly iterate on your agent’s design. Create a version to experiment with different instructions, subagents, or actions and preserve your current configuration. Or create a version to save as a backup, so you can revert quickly.").

1. From the Agents list in the Agentforce Studio app, open the agent you want to add a subagent to.
2. From the Explorer panel, hover over Subagents and click ![Plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_builder_plus_icon.png).
3. Select **Add from Asset Library**.
4. Select one or more subagents to add to your agent.
5. Click **Add to agent**.

A copy of each of the subagents you selected is added to your agent, and you can edit this copy. Any changes you make to the subagent apply only to this agent version and don’t affect other agents or the subagent in the asset library.

If you use the Agent Router to control subagent routing and classification, each subagent you add to your agent is automatically added to the Agent Router’s reasoning actions.

When you add a subagent to an agent, customize the subagent for your business needs.

- Review and customize the subagent’s instructions and reasoning actions.
- Review and customize any agent actions included with the subagent, including the underlying flows, prompt templates, or other reference actions.
- If you use the Agent Router, specify any logic or instructions for routing conversations to the subagent.