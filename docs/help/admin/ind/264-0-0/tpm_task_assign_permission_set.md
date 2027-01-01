---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00f47f384c378066d82d0d091186c0305ba3b19b9f8d7fbdb01d868d4fa53dd6
title: Grant Agent Access to a User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_assign_permission_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_assign_permission_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8779bf332550cd88ae94c1b9bfe9ade9b4de2745202d655ac6ab84d6cc1dc520
description: To let users interact with the KAM Agent, add the agent to a new or existing permission set.
products:
  - Consumer Goods
release: "264"
---
# Grant Agent Access to a User

To let users interact with the KAM Agent, add the agent to a new or existing permission set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods
                Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on licenses</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67959e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67959e72 ">To configure agent context and filters</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67959e72 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. Assign Access CGCloud AI Assistive Agent permission set to your Agentforce users.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. Click **Access CGCloud AI Assistive Agent**
    3. Click **Manage Assignments.**
    4. Select all your users and then click **Add Assignments**.
2. Assign a custom permission set to your Agentforce users.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. Create a permission set or select an existing custom permission set that you plan to assign to your Agentforce users.
    3. In the permission set settings, click **Agent Access**.
    4. Click **Edit**.
    5. From the list of Available Agents, select KAM Agent and add it to the Enabled Agents list.
    6. Save your changes and go back to **Permission Set Overview**
    7. Click **App Permissions**, and then select **Run Flows**.
    8. Save your changes.

After you configure the permission set, assign it to your users.