---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ff0617cb198b85c90be7f72a53411d1d8b200ea0f237cd5818fce1a294c38b0
title: Set Up a Contract Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_set_up_agentforce_employee_agent_aea_for_contract.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_agentforce_employee_agent_aea_for_contract.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e091d7f50bd73ec26195a4abdb87071cf22633af372d10a4070c1311b6dda49
description: Create and configure a contract by using Agentforce Employee agent template to help your users efficiently find and manage contract-related information. After creating the agent, add essential contract search topics, and assign permissions to ensure the right users have access to relevant contract insights and functionalities.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Set Up a Contract Agent

Create and configure a contract by using Agentforce Employee agent template to help your users efficiently find and manage contract-related information. After creating the agent, add essential contract search topics, and assign permissions to ensure the right users have access to relevant contract insights and functionalities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12066e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12066e69 ">To set up a contract agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12066e69 ">
              <p>Data Cloud Architect [Home Org] </p>
              <p>OR</p>
              <p>Data Cloud One [Companion Org]</p>
              <p> AND
              </p>
              <p>CLM Admin User</p>
              <p> AND </p>
              <p style="margin-bottom:0;">Contracts AI User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. [Create a Contract Agent.](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&type=5&language=en_US) and update these fields:
    
     
    | Field | Value |
    | --- | --- |
    | Name | Contract Agent |
    | API Name | Contract\_Agent |
    | Description | Use a contract agent to ask questions or generate summaries from contract documents using natural language. |
2. Add Subagents to the Created Contract Agent.
    1. In the Explorer panel, click the plus icon next to the Experience Management subagent and select **Add from Asset Library**.
    2. Find and select **Contract Document Overview**.
    3. (Optional) To create a task or set reminders, select **Manage Deals**. To draft and send emails, select **General CRM**.
    4. Click **Add to Agent**.
    5. In the Subagents section, remove **General FAQ**.
3. Grant Users Access to the Contract Agent.
    1. In Setup, find and select **Permission Sets**.
    2. Click **New**.
    3. Enter the Label as AccessContractAgent.
    4. Save your changes.
    5. In the Apps section, click **Agent Access**.
    6. Click **Edit** and move **Contract Agent** from **Available Agents** to **Enabled Agents**.
    7. Save your changes.
    8. Assign the created permission set to admin and business users.

#### See Also

- [Create an Agent from an Agentforce Employee Agent Template](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&type=5&language=en_US)
- [Agent Topic: Manage Deals](https://help.salesforce.com/s/articleView?id=ai.copilot_topics_ref_manage_deals.htm&type=5&language=en_US)
- [Agent Topic: General CRM](https://help.salesforce.com/s/articleView?id=ai.copilot_topics_ref_general_crm.htm&type=5&language=en_US)
- [Agentforce Glossary of Terms](https://help.salesforce.com/s/articleView?id=ai.copilot_glossary.htm&type=5&language=en_US)