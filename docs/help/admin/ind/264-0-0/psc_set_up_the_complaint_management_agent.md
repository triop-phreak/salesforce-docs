---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49d0681c4d1bca3643dc92188e1560fbd7b0bef09eb492e4e33913e0f84e2f56
title: Set Up the Complaint Management Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_set_up_the_complaint_management_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_set_up_the_complaint_management_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf28d2f2896598af0ac7a805390fc2d26d8d4c31ad89d4c846f65dde11b9b2a5
description: Create an agent with the Agentforce Employee Agent template and add the Complaint Resolution and Complaint-to-Case Conversion subagents to it. Create and assign a permission set to give complaint intake officers access to the agent.
products:
  - Public Sector
release: "264"
---
# Set Up the Complaint Management Agent

Create an agent with the Agentforce Employee Agent template and add the Complaint Resolution and Complaint-to-Case Conversion subagents to it. Create and assign a permission set to give complaint intake officers access to the agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Create the Complaint Management Agent

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41288e81">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41288e81 ">To build an Employee agent :</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41288e81 ">
                <p>Manage AI Agents and Manage Agentforce Employee Agents</p>
                <p>OR</p>
                <p style="margin-bottom:0;">Customize Application</p>
              </td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Agent, and select **Agentforce Agents**.
2. Click **New Agent**.
3. Select the **Agentforce Employee Agent** template, and then click **Next**.
4. Click **Added** to remove the General FAQ subagent that’s included by default, and then click **Next**.
5. Enter a name, such as Complaint Management Agent.
6. Enter an API name, such as ComplaintManagementAgent.
7. Enter a description and a role.
8. For Company, enter information about your agency, and then click **Next**.
9. Skip the data source select, and click **Create**. The agent is created. It then opens in Agent Builder.
10. Add the subagents.
    1. Click **New**, and select **Add from Asset Library**.
    2. Search for and select the **Complaint Resolution** and **Complaint-To-Case Conversion** subagents, and then click **Finish**.
11. In Agentforce Builder, use the Conversation Preview area to test your agent with some utterances.
12. Activate the agent.

## Create and Assign a Complaint Management Agent Permission Set

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41288e273">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41288e273 ">To create permission sets:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41288e273 ">Manage Profiles and Permission Sets</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41288e273 ">To assign permission sets:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41288e273 ">Assign Permission Sets</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Permission, and then select **Permission Sets**.
2. Click **New**.
3. Enter a label, such as Complaint Management Agent Access.
4. Press Tab to automatically fill in an API name based on the label.
5. Save the permission set.
6. On the page for your new permission set, click **Agent Access**.
7. Click **Edit**.
8. Select **Complaint Management Agent** that you want users to have access to and add it to Enabled Agents.
9. Save your changes.
10. Go to the permission set page, and click **Manage Assignments**.
11. Click **Add Assignments**.
12. Select the users you want to give access to and click **Assign**.

When you activate your agent, it’s available in the Agentforce panel in Lightning Experience and in the Salesforce mobile app for all users that you granted access to. If a user has access to more than one agent in the Agentforce panel, the user can select which agent to interact with from a dropdown menu.