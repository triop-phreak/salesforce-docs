---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d4d20456769bde6aa270c34e3ab7bb2f7a6f82d36be51bcb333b43a7e1cb6e3
title: Enable Agent Memory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_memory_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_memory_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79772fb274585ced18f527afe196cd236f67afb325e6305daf4f6bc7bea52b0d
description: Enable Agent Memory at the agent level so the agent can recall relevant details from your users' conversations and personalize future responses. Enabling memory applies to all of your agent's users, and for Agentforce Employee agents in Lightning Experience, each user then individually chooses whether to opt in.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Enable Agent Memory

Enable Agent Memory at the agent level so the agent can recall relevant details from your users' conversations and personalize future responses. Enabling memory applies to all of your agent's users, and for Agentforce Employee agents in Lightning Experience, each user then individually chooses whether to opt in.

### Required Editions

To use Agent Memory, your agent must use Agent Script in Agentforce Builder. Legacy agents don't support Agent Memory.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d152219e81">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d152219e81 ">To enable Agent Memory:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d152219e81 ">Manage AI Agents AND <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;type=5&amp;language=en_US" target="_blank">the required permissions for your agent
                type</a></td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, enter Agent, select **Agentforce Studio**, and click **Agents**.
2. Open the agent that you want to enable memory for, or [create a new agent](https://help.salesforce.com/s/articleView?id=ai.agent_setup_create.htm&release=264.0.0&type=5 "Create intelligent, trusted, and customizable agents for your customers and employees.").
3. In Agentforce Builder, toggle to **Script** view.
4. In the Agent Script, add memory: enabled: True in the context block.
    
    Agent Script autocompletes the property as you type. Values are case-sensitive. Use True or False.
    
    ![Agent Script showing the memory property set to enabled True in the context block.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_memory_enable_script.png)
5. Save your changes.
6. Start a preview conversation to validate that memory is retained across interactions.
7. Commit and [activate your agent](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&release=264.0.0&type=5 "Activate your agent to make it available to your customers or employees. When an agent is deployed to one or more channels, including the Agentforce panel, activating the agent makes it immediately available to your users.").
    
    Committed versions can't be edited. To make changes, create a new version. See [Versioning and Editing Agents](https://help.salesforce.com/s/articleView?id=ai.agent_versions_lifecycle.htm&release=264.0.0&type=5 "Learn about the different states of agents as you create and iterate on your agents, including editable states and how to version your agent.").

To turn off Agent Memory, in the context block, set enabled to False under memory. Then save your changes and commit a new version.

When Agent Memory is turned off, your agent stops creating and using memories. Existing memories stay saved.

Agent Memory also depends on an org-level setting that is on by default. If your org turns off conversational memory, no agent creates or uses memories, even when memory is enabled in its Agent Script. See [Turn Off Conversational Memory for Your Org](https://help.salesforce.com/s/articleView?id=ai.agent_memory_toggle_conversation_memory.htm&release=264.0.0&type=5 "Turn off conversational memory for all AI agents in your org at once, instead of one by one.").

For Agentforce Employee agents in Lightning Experience, users must also opt in before the agent begins creating memories for them. See [Manage Agent Access to Your Memories](https://help.salesforce.com/s/articleView?id=ai.agent_memory_manage_access.htm&release=264.0.0&type=5 "Choose which agents can create memories from your conversations. Turning off access for an agent stops it from creating new memories, without deleting the ones it already created.").