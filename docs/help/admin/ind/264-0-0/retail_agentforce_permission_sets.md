---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e98a54d55130f3029a085f68938da030a2df7aab3c41d748511265dc2605f9d
title: Assign Permission Sets to Work with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_agentforce_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_agentforce_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e34175f7d30e9ed6f0f4a9aad111f752778612c1d45ad69418ec6352ca8a5f1f
description: Assign users the permission sets they require to set up and use Agentforce in Retail Execution.
products:
  - Consumer Goods
release: "264"
---
# Assign Permission Sets to Work with Agentforce

Assign users the permission sets they require to set up and use Agentforce in Retail Execution.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
                <strong>Unlimited</strong> editions with Consumer Goods
                Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
                licenses.
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d73446e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73446e68 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73446e68 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, enable Agentforce and Retail Execution org preferences in the Consumer Goods Cloud. See [Enable Agentforce for Consumer Goods Cloud on Desktop App](https://help.salesforce.com/s/articleView?id=ind.retail_org_preference_agentforce.htm&release=264.0.0&type=5 "To work with Agentforce in Retail Execution, assign permissions to your users from the setup page. Turn on a sync setting for sales reps to interact with agents from a sidebar on their Consumer Goods Cloud mobile app on tablets.").

To assign permission sets to users:

## Permissions Sets for Customer Service Assistance

Assign permission sets to users for using the Customer Service Assistance.

1. From Setup, in the Quick Find box, enter Users and then select **Users**.
2. Click a user record.
3. Click **Permission Set Assignments** , and then click **Edit Assignments**.
4. For admins, move these permission sets to the Enabled Permission Sets list:
    - Prompt Template Manager
    - (Manage AI Agents and Manage Agentforce Employee Agents), OR Customize Application
5. For users, move these permission sets to the Enabled Permission Sets list:
    - Prompt Template User
    - Access CGCloud AI Assistive Agent
    - Industries Service Excellence
    - Retail Execution permission sets based on the users' profile. See [Permission Sets From Summer ’24](https://help.salesforce.com/s/articleView?id=ind.cg_permsets_re_from_summer24.htm&release=264.0.0&type=5 "Review the recommended managed package permission sets for different user roles within the Consumer Goods Cloud.").
    - Consumer Goods Cloud Service OR Consumer Goods Cloud Sales and Service (based on the permission sets assigned to the logged in user)
    - CGCloud Service User
6. Save your changes.

## Permissions Sets for Retail Execution Visit Assistant

Assign permission sets to users for Retail Execution Visit Assistant.

1. From Setup, in the Quick Find box, enter Users and then select **Users**.
2. Click a user record.
3. Click **Permission Set Assignments** , and then click **Edit Assignments**.
4. For admins, move these permission sets to the Enabled Permission Sets list:
    - (Manage AI Agents and Manage Agentforce Employee Agents), OR Customize Application
5. For users, move these permission sets to the Enabled Permission Sets list:
    - Access CGCloud AI Assistive Agent
    - Retail Execution permission sets based on the users' profile. See [Permission Sets From Summer ’24](https://help.salesforce.com/s/articleView?id=ind.cg_permsets_re_from_summer24.htm&release=264.0.0&type=5 "Review the recommended managed package permission sets for different user roles within the Consumer Goods Cloud.").
6. Save your changes.