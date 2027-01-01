---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 090f66921c38a39f183db35e4cef28e3657e9ba2f79f143d18c0e7922ce78b3d
title: Commit an Agent Version
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_versions_commit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_versions_commit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da463805cd66f5b30889c3f334306600f6aaac15976cbcf00eeebf13ef4f10ed
description: Commit an agent version to save a snapshot of your agent and prepare your agent for use outside of Agentforce Builder. Your agent version must be committed to activate it.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Commit an Agent Version

Commit an agent version to save a snapshot of your agent and prepare your agent for use outside of Agentforce Builder. Your agent version must be committed to activate it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d114155e78">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114155e78 ">To commit an agent version:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114155e78 ">Manage AI Agents AND <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;type=5&amp;language=en_US" target="_blank">the required permissions for your agent
                type</a></td>

          </tr>
        </tbody>
      </table>

1. From the Agents page of the Agentforce Studio App, create a new agent or open an existing agent version.
2. If there are multiple versions of your agent, from the header in Agentforce Builder, select the agent version you want to commit.
3. Modify your agent, saving your changes as you go.
4. When you’re ready to commit your agent version, click **Commit Version**.

After you’ve committed your agent version, you can no longer make changes to it. The agent version is saved to metadata in your org, and you can [activate it](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&release=264.0.0&type=5) for your customers or employees.

To make changes to an agent version after you’ve committed it, [create a new draft](https://help.salesforce.com/s/articleView?id=ai.agent_versions_draft.htm&release=264.0.0&type=5 "Create multiple versions of an agent to seamlessly iterate on your agent’s design. Create a version to experiment with different instructions, subagents, or actions and preserve your current configuration. Or create a version to save as a backup, so you can revert quickly.").