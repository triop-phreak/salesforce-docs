---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ffbf69b0e56d28b1ab4fab3204b999f6bdd1e0fc3fdb9e133ff2edd4bb0304e
title: Configure Account Plan Statuses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_key_account_management_map_account_plan_statuses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_key_account_management_map_account_plan_statuses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d20e15455828ecf60d4c05a231855eed44b03118a8763df97a557688906e9be9
description: To enable Account Plans to ascertain the progress of each plan and display the plan's completion percentage, map the completion statuses of the Account Plan, Account Plan Objective, and Action Plan records. Also configure the default status value of Action Plan records.
products:
  - Life Sciences
release: "264"
---
# Configure Account Plan Statuses

To enable Account Plans to ascertain the progress of each plan and display the plan's completion percentage, map the completion statuses of the Account Plan, Account Plan Objective, and Action Plan records. Also configure the default status value of Action Plan records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d92790e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92790e68 ">To map account plan statuses:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92790e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Admin Console**.
2. Select **Key Account Management**.
3. In the left navigation pane, select **KAM Settings**.
4. For Action Plan Completion Status, select **Completed**.
5. For Account Plan Objective Completion Status, select **Completed**.
6. For Account Plan Completion Status, select the value that indicates that the plan is complete.
7. For Action Plan Default Status, select the initial value to assign to an action plan when it’s created.
8. Save your changes.