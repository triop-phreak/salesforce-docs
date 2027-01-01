---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 780e11cef8d0fb94c226d981cd67bc789d3d04dd8e3e6b37e22a9d19303ec441
title: Remove a Connected Subagent from an Orchestrator Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_multi_orch_remove.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_multi_orch_remove.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b44b02bc62ce1d6e33698b9e77afbcf6a6f23ca617e27a661e22d1a653d580de
description: Remove a connected subagent you no longer need from your orchestrator agent. Removing the connected subagent doesn’t affect the reference agent on which this connected agent is based.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Remove a Connected Subagent from an Orchestrator Agent

Remove a connected subagent you no longer need from your orchestrator agent. Removing the connected subagent doesn’t affect the reference agent on which this connected agent is based.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d230187e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d230187e78 ">To add a connected subagent to an orchestrator agent</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d230187e78 ">Manage AI Agents AND the <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;language=en_US" target="_blank">required permissions for your agent type</a>
            </td>

          </tr>
        </tbody>
      </table>

To change your agent, it must be in a draft state. To change a committed agent, [create a new draft](https://help.salesforce.com/s/articleView?id=ai.agent_versions_draft.htm&release=264.0.0&type=5 "Create multiple versions of an agent to seamlessly iterate on your agent’s design. Create a version to experiment with different instructions, subagents, or actions and preserve your current configuration. Or create a version to save as a backup, so you can revert quickly.").

1. From the Agents list in the Agentforce Studio app, open the agent from which you want to remove a connected subagent.
2. In the Explorer, right-click the connected subagent you want to remove, select **Delete**, then select **Yes, Delete** to confirm deletion.
3. Save your work.