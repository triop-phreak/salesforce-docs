---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a77e5dba2699a21eaf68681791d7a47afa2c16a295567e233f2263d80e328136
title: Build and Activate Agentforce Sales Coach
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_agents_coach_setup_agent_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_agents_coach_setup_agent_builder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30052dd32793f55f77cc813f53255c194ac47c849a38090d0f5a658e3b106c6d
description: Finish setting up Agentforce Sales Coach by creating an agent in Agentforce Builder. Before you get started, make sure you’ve completed the steps in Set Up Agentforce Sales Coach.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Build and Activate Agentforce Sales Coach

Finish setting up Agentforce Sales Coach by creating an agent in Agentforce Builder. Before you get started, make sure you’ve completed the steps in Set Up Agentforce Sales Coach.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations or Agentforce 1 Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12518e64">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12518e64 ">To create an agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12518e64 ">Manage Agentforce Sales Coach </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/images/icon_note.png)

Note

If you accessed Agentforce Builder from step 8 of the Agentforce Sales Coach setup page, start on step 5 of this task.\\

1. From the App Launcher, enter Agent and then select the Agentforce Studio app.
2. On the Agents tab, click **New Agent**.
3. Select **Agentforce Sales Coach** as the agent type.
4. Provide the required information for the agent, and then click **Let’s Go** to access the agent’s details.
    
    If you selected New User, a user is created and associated with the agent automatically. Otherwise, search and select an existing agent user.
5. Review the subagents shown, and verify these subagents are added.
    
    - Agentforce Sales Coach: Opportunity Coaching
    - Agentforce Sales Coach: Negotiation/Review Role-Play
    - Agentforce Sales Coach: Proposal Quote Role-Play
6. Select **Language Settings** from the Explorer menu and select from the set of languages your agent can use for conversational responses and select the appropriate tone.
7. (Optional) [Create an Agentforce Data Library](https://help.salesforce.com/s/articleView?id=ai.data_library_setup.htm&type=5&language=en_US) and upload files.
    1. Update the agent user permission set to access the default data space. For steps, see [Verify Access to Data Space](https://help.salesforce.com/s/articleView?id=sales.sales_agents_coach_add_retriever_updated.htm&release=264.0.0&type=5 "Before you add retrievers, make sure that the Agentforce Sales Coach permission set has access to the default data space specific to the Agentforce Data Library.").
    2. Add the retriever for Agentforce Data Library to your prompt templates.
8. Click **Activate** when you're ready to make your agent available to users.