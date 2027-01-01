---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89bb54a909280d4229c386fb1fdef8041579235a4239bdc3e1d5687f1b02d83f
title: Create and Configure the IT Service Fulfiller Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_agentforce_setup_fulfiler_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_agentforce_setup_fulfiler_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0027a86afb8f3eb0ee776f83e37009b71ea447a2b5d89e3db39916791e6672c
description: Create and configure the IT Service Fulfiller agent to help IT teams manage incidents, problems, change requests, and releases. Activate the template and add custom subagents and actions as required. Enable proactive assistance to help IT team manage the service lifecycle. Agent actions use customizable search to find similar incidents, problems, change requests, and knowledge articles.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Create and Configure the IT Service Fulfiller Agent

Create and configure the IT Service Fulfiller agent to help IT teams manage incidents, problems, change requests, and releases. Activate the template and add custom subagents and actions as required. Enable proactive assistance to help IT team manage the service lifecycle. Agent actions use customizable search to find similar incidents, problems, change requests, and knowledge articles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25587e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25587e71 ">To enable Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25587e71 ">
              <p>Manage AI Agents AND the required permissions for your agent type</p>
              <p> OR
              </p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note Before you customize anything, deploy the IT Service data kit to the default data space. The prebuilt flows work only when the data kit is in the default data space.

1. From Setup, search and select **Salesforce Go**.
2. From Salesforce Go, search and select **IT Service**.
3. For IT Service card, select **Get Started** or **Keep Going**.
    
    If the Agentforce status is not On, select **Turn On Agentforce Studio**, follow the activation steps, and return to Agentforce for the IT Service page.
4. Under Enable IT Service Agent Templates, turn on **IT Service Fulfiller**.
5. If you already have an IT Service Fulfiller agent, upgrade it to use customizable search actions.
    
    New IT Service Fulfiller agents use customizable search actions. If you're setting up the agent for the first time, skip this step. Your existing agent stays as it is until you switch, so you can test the new agent before you roll it out.
    
    1. Under IT Service Fulfiller, in the Upgrade Your Search Experience section, click **Try Customizable Search Actions**.
    2. Update your data kit to set up the search indexes and retrievers.
    3. Create your new IT Service Fulfiller agent.
    4. Reapply your customizations to the new agent.
    5. Test the new agent, and then select **Activate**.
    6. Switch your users and channels to the new agent.
6. For Build and Manage Agent, select **Go**.
    
    For an IT Service Fulfiller agent, make sure to [add these subagents to the agent](https://help.salesforce.com/s/articleView?id=ai.copilot_topics_add_standard.htm&type=5&language=en_US).
    
    - Calendar Management
    - Change Management
    - Incident Management
    - Problem Management
    - Release Management
7. If needed, add other standard or custom subagents to your agent. See [Agent Subagents](https://help.salesforce.com/s/articleView?id=ai.copilot_topics.htm&type=5&language=en_US).
    
    Subagents help agents identify the types of user requests, determine the scope of requests, make decisions, and perform actions. Add standard subagents to an agent from the asset library and create custom subagents.
8. Manage actions for your agent. See [Agent Actions](https://help.salesforce.com/s/articleView?id=ai.copilot_actions.htm&type=5&language=en_US).
    
    Actions help agents use Salesforce Platform capabilities, such as flows, prompt templates, Apex, and APIs. You can add actions to subagents, create custom actions, and customize standard actions.
    
    To control which records ground the suggestions from IT Service agent actions, customize the search retrievers. Clone and edit the retrievers, and then update the flows to use the new retrievers. To use a different data space, update the flows to reference the retrievers in that data space. Changing the data space setting alone isn't enough.
9. Define variables for your agent. See [Agent Variables](https://help.salesforce.com/s/articleView?id=ai.agent_variables.htm&type=5&language=en_US).
    
    Variables control how your agent uses subagents and actions and to provide more information about a conversation.
10. To test the configuration in the Conversation Preview pane, enter a prompt related to the new subagent to verify that the agent builds a plan and executes the correct actions.
11. To deploy the agent, select **Activate**.
    
    The agent is deployed and activated.
12. For Configure Proactive Assistance for IT service fulfillers, select **Go to Setup**.
13. [Set up proactive assistance for incidents and problems](https://help.salesforce.com/s/articleView?id=service.it_srvcs_proactastnc_setup.htm&type=5&language=en_US).