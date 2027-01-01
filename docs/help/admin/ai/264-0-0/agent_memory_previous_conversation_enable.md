---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: abdf7ebe6c59b21fdb5429360d7d430cbc5c2faedbaa9055d6a68336a69478c0
title: Enable Previous Conversations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_memory_previous_conversation_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_memory_previous_conversation_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef5d87aa2b3131cc6d53fe1310eb5b8bc0e0973f8b1bda13420b65cf4faac965
description: When your users start a new session, your agent uses the last 60 messages from their previous conversations to pick up where they left off, avoid asking the same questions, and maintain context.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Enable Previous Conversations

When your users start a new session, your agent uses the last 60 messages from their previous conversations to pick up where they left off, avoid asking the same questions, and maintain context.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59586e78">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59586e78 ">To enable Previous Conversations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59586e78 ">Manage AI Agents AND <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;type=5&amp;language=en_US" target="_blank">the required permissions for your agent
                type</a></td>

          </tr>
        </tbody>
      </table>

To use Previous Conversations, turn on Agentforce Session Tracing. See [Set Up Agentforce Session Tracing](https://help.salesforce.com/s/articleView?id=ai.generative_ai_session_trace_setup.htm&release=264.0.0&type=5 "Turn on Agentforce Session Tracing to collect and store, in Data 360, detailed data about agent sessions. By default, Agentforce Session Tracing is off. For orgs with only one dataspace, it’s turned on by default."). Your agent must use Agent Script in Agentforce Builder. Legacy agents don't support Previous Conversations. Previous Conversations works only for logged-in users.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Previous Conversations doesn't store previous conversations. It uses the previous conversations that Agentforce Session Tracing already stores for feedback and analytics. Agentforce Session Tracing doesn't delete those conversations on a set schedule.

1. From the App Launcher, enter Agent, select **Agentforce Studio**, and click **Agents**.
2. Open the agent that you want to enable Previous Conversations for, or [create a new agent](https://help.salesforce.com/s/articleView?id=ai.agent_setup_create.htm&release=264.0.0&type=5 "Create intelligent, trusted, and customizable agents for your customers and employees.").
3. In Agentforce Builder, toggle to **Script** view.
4. In the Agent Script, add past\_conversations: enabled: True in the context block.
    
    Agent Script autocompletes the property as you type. Values are case-sensitive. Use True or False.
    
    ![Agent Script showing the past\_conversations property set to enabled True in the context block.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_memory_previous_conversation_enable_script.png)
5. Save your changes.
6. Start a preview conversation to validate that the agent uses context from previous sessions. See [Test Your Agent in Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.agent_test_in_builder.htm&release=264.0.0&type=5 "Manually testing your agent in Agentforce Builder provides a detailed, step-by-step trace of your agent's interactions and processes. Use the Preview panel to chat with your agent, then review subagent selection, action execution, and reasoning on the Interaction Summary panel. For more details about any step, converse with the Agentforce Assistant.").
7. Commit and [activate your agent](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&release=264.0.0&type=5 "Activate your agent to make it available to your customers or employees. When an agent is deployed to one or more channels, including the Agentforce panel, activating the agent makes it immediately available to your users.").
    
    Committed versions can't be edited. To make changes, create a new version. See [Versioning and Editing Agents](https://help.salesforce.com/s/articleView?id=ai.agent_versions_lifecycle.htm&release=264.0.0&type=5 "Learn about the different states of agents as you create and iterate on your agents, including editable states and how to version your agent.").

Your agent now uses the 60 most recent utterances from your users' previous sessions, including both their messages and the agent's replies.

To turn off Previous Conversations, in the context block, set enabled to False under past\_conversations. Then save your changes and commit a new version.

When Previous Conversations is turned off, your agent stops using previous conversations. Agentforce Session Tracing keeps the conversations that it stores.