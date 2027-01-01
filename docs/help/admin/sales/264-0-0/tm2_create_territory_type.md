---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1a8836b49d5cc2eaec8b031a501883eb9278b38ca3f7bb7d642a1c294db94e5
title: Create Territory Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/tm2_create_territory_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.tm2_create_territory_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ef7add28e6056e99b6046dd1f3f07f3209d06eb41f3ace6852e05de206873ff
description: Categorize and define individual territories. Creating territory types is the first step in building your territory model in Salesforce.
products:
  - Sales Cloud
release: "264"
---
# Create Territory Types

Categorize and define individual territories. Creating territory types is the first step in building your territory model in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic for some features and Lightning Experience for all features</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d80124e73">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80124e73 ">To create a territory type:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80124e73 ">
              <p>View Setup and Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Territories</p>
            </td>

          </tr>
        </tbody>
      </table>

Examples of territory types you can create include Named Accounts, Direct Accounts, and Overlay Sales.

1. From Setup, enter Territory Types in the Quick Find box, then select **Territory Types**.
2. Click **New Territory Type**.
3. Enter a label and a description. In your description, make sure that you clearly indicate what kinds of territories belong to that type.
4. Specify a territory type priority.
5. Click **Save**.

#### See Also

- [How Do Permissions for Territories Affect Feature and Data Access?](https://help.salesforce.com/s/articleView?id=sales.tm2_how_access_permissions_work.htm&release=264.0.0&type=5 "Anticipate how permissions for Sales Territories affect administration and provide access to records and data.")
- [Territory Type Priority](https://help.salesforce.com/s/articleView?id=sales.tm2_territory_type_priority.htm&release=264.0.0&type=5 "Specifying and managing territory type priority information helps you choose the appropriate territory type for territories you create or edit. You create your own priority scheme. For example, 001 can indicate that a territory type is the highest priority or the lowest. Make sure that your scheme can scale as you add more territory types.")