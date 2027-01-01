---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84a19c19ef3dd2f6bf2e7d17477e07ee4e44da05c019091798e5112e2758f902
title: Set Up Account Hierarchy in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/account_hierarchy_setup_aloha.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.account_hierarchy_setup_aloha.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a0c108394582a2ef201df0e7c250eb12562f22c164e358ec1ae1c537b055217
description: Provide a link to the account hierarchy on account records so sales reps can view relationships between parent accounts and their subsidiaries.
products:
  - Sales Cloud
release: "264"
---
# Set Up Account Hierarchy in Salesforce Classic

Provide a link to the account hierarchy on account records so sales reps can view relationships between parent accounts and their subsidiaries.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18168e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18168e56 ">To view account hierarchies:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18168e56 ">Read on accounts</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18168e56 ">To create account hierarchies:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18168e56 ">Edit on accounts</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18168e56 ">To add, edit or delete hierarchy columns:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18168e56 ">Modify All Data</td>
          </tr>
        </tbody>
      </table>

Account hierarchies display accounts related via the Parent Account field. To maintain a complete account hierarchy, enter an account in the Parent Account field for every account except the one at the top of the hierarchy.

1. From Setup, in the Quick Find box, enter Account Settings and then click **Account Settings**.
2. Select **Show View Hierarchy link on account pages in Salesforce Classic**.
    
    Whenever an account is related to another account via the Parent Account field, the account detail page includes a **View Hierarchy** link.

#### See Also

- [Considerations for Using Account Hierarchy](https://help.salesforce.com/s/articleView?id=sales.account_parent.htm&release=264.0.0&type=5 "All hierarchies display accounts related via the Parent Account field. Keep these considerations in mind when you create account hierarchies.")