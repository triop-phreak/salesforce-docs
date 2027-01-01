---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 889da78d3c8ff979e513744b22e48f52882d2e189458444fc2f97f4233f1b781
title: Enable Person Accounts and Assign Permissions for Patient and Member Outreach
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_health_engmt_enable_person_accounts_and_assign_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_health_engmt_enable_person_accounts_and_assign_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1422c0ef57029d2121a10dead93a093200d4d9f67a229af555d49eafe7ea84f
description: To help your marketing teams create and manage outreach campaigns for patients and members, enable person accounts and assign the required permissions to the marketing admin and marketing manager.
products:
  - Health
release: "264"
---
# Enable Person Accounts and Assign Permissions for Patient and Member Outreach

To help your marketing teams create and manage outreach campaigns for patients and members, enable person accounts and assign the required permissions to the marketing admin and marketing manager.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Agentforce for Health Cloud, and Data Cloud add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d158246e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d158246e67 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d158246e67 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. [Enable Person Accounts](https://help.salesforce.com/s/articleView?id=ind.hc_admin_enable_person_account_in_salesforce.htm&type=5&language=en_US).
2. Assign the required permission sets to the marketing admin user.
    1. From Setup, in the Quick Find box, search for and then select **Permission Sets**.
    2. Select the Health Cloud Foundation permission set.
    3. Click **Manage Assignments**, click **Add Assignments**, select the users you want to assign to this permission set, click **Assign**, and then click **Done**.
    4. Repeat the prior steps to assign users to the Marketing Cloud Admin, and Data Cloud Architect permission sets.
3. Assign the required permission sets to the marketing manager user.
    1. From Setup, in the Quick Find box, search for and then select **Permission Sets**.
    2. Select the Health Cloud Foundation permission set.
    3. Click **Manage Assignments**, click **Add Assignments**, select the users you want to assign to this permission set, click **Assign**, and then click **Done**.
    4. Repeat the prior steps to assign users to the Marketing Cloud Manager, and Data Cloud User permission sets.