---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eba88a88c70b5ce9c64a7fa9a95f512a1275b5ab146ca5c8820ffc9b7cdea844
title: Identify Users in Territories Assigned to Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/tm2_identify_users_in_territories_assigned_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.tm2_identify_users_in_territories_assigned_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6da1ecf1a97b05238f8eab2b6db5fb819e138c3bdc05da369c6c455af9cae52
description: Find out who has access to accounts directly in account detail pages.
products:
  - Sales Cloud
release: "264"
---
# Identify Users in Territories Assigned to Accounts

Find out who has access to accounts directly in account detail pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and
              Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Available in: <strong>Developer</strong> and <strong>Performance</strong> Editions and in
                <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47565e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47565e75 ">To view users in territories from <samp>Active</samp>,
              <samp>Planning</samp>, or <samp>Archived</samp> territory
              models that are assigned to an account:
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47565e75 ">
              <p>View Setup and Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Territories</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47565e75 ">To view users in territories in the <samp>Active</samp> territory
              model that are assigned to an account:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47565e75 ">
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the account that has territories assigned.
2. Identify the users from the Users in Assigned Territories related list.
    
    The Modified Date field in this related list tells the last time when the user territory association record was modified. In some cases, it indicates when the user was assigned to the territory.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_example.png)

Example Six sales reps are assigned to the East Coast territory. Because XYZ Publishing is also assigned to the East Coast territory, those reps in the territory appear in the Users in Assigned Territories related list on the XYZ Publishing account.

#### See Also

- [How Do Permissions for Territories Affect Feature and Data Access?](https://help.salesforce.com/s/articleView?id=sales.tm2_how_access_permissions_work.htm&release=264.0.0&type=5 "Anticipate how permissions for Sales Territories affect administration and provide access to records and data.")