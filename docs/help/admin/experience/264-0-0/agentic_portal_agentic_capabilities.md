---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66e73a6be407e4f810a92f3cc695b2f538a230dd284dcefc70d39c00fb5efc82
title: Configure Agentic Capabilities and Personalization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/agentic_portal_agentic_capabilities.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.agentic_portal_agentic_capabilities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b27cbf3b26e7502ac7fab0cca23b542e81cf3450a7a372284db4c2a8adb41466
description: Connect the chat records, agent, and Data Cloud personalization that power your portal's conversations.
products:
  - Experiences
release: "264"
---
# Configure Agentic Capabilities and Personalization

Connect the chat records, agent, and Data Cloud personalization that power your portal's conversations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Aura and LWR Experience Cloud Sites</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Chat with the Einstein for Service, Einstein Platform, Community, Community Plus, or Agentforce for Service add-on</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Access to some standard agent actions requires additional add-on licenses.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d83489e70">User Permissions Needed</th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d83489e76">Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d83489e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d83489e70 d83489e76 ">Select or create an agent</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83489e70 d83489e79 ">Manage Agentforce</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d83489e70 d83489e76 ">Select a Data Graph</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83489e70 d83489e79 ">Data Cloud provisioned and read access to Data Graph records</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d83489e70 d83489e76 ">Select a Greeting Prompt Template</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83489e70 d83489e79 ">Prompt Template Manager permission set</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d83489e70 d83489e76 ">Configure Search Recommendations</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83489e70 d83489e79 ">Agent for Coworker enabled, and the Agentforce Coworker permission</td>

          </tr>
        </tbody>
      </table>

To use personalization, turn on Data Cloud. See [Prerequisites and Licenses for Agentic Portal Setup](https://help.salesforce.com/s/articleView?id=experience.agentic_portal_prereqs.htm&release=264.0.0&type=5 "Before you run the wizard, confirm your edition, add-on licenses, org access permission, and the Setup features it depends on.").

You set up the Intelligence section in the same Review and Publish sidebar that you used in the previous task. You need an agent to publish. For an Agentic Portal, the Orchestrator record is always an Agentforce Orchestrator. The wizard doesn't create the messaging channel or the Agentforce Orchestrator until you click Publish. If you click New for the agent, the agent record is created at that moment.

1. In the Review and Publish sidebar, expand **Intelligence**, and then expand **Agentic Capabilities**.
2. If your portal serves both guests and authenticated users, set up each audience on its own tab: **Guest** and **Authenticated**.
3. Select the records that connect the chat to your agent.
    
    1. For Embedded Service Deployment, select an existing deployment or click **\+ Add New Deployment**.
    2. For Messaging Channel and Orchestrator, select an existing record or add a new one.
    3. For the agent, select an existing agent or create one.
    
    The list shows only deployments that aren't in use. If you select an existing deployment, the wizard fills in the rest. For how these choices connect, see [How Enhanced Chat Auto-Provisions with Your Agentic Portal](https://help.salesforce.com/s/articleView?id=experience.agentic_portal_enhanced_chat.htm&release=264.0.0&type=5 "When you publish, the wizard creates the Enhanced Chat records the portal needs, so you don't configure them separately.").
4. To personalize greetings, on the Authenticated tab, under Personalization, select a **Data Graph** and a **Greeting Prompt Template**.
    
    You manage Data Graphs on the Data Graph list page, and Greeting Prompt Templates in Einstein Prompt Studio.
5. Under Search Recommendations, select the capabilities that power the Agentic Coworker search. The agent uses these capabilities as grounding knowledge for its responses.