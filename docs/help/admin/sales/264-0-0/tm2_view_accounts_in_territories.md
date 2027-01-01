---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9ac716d73c65d31d199d78a1582b45d2e2baa40d39d016458df0adddd18ee75
title: View a List of the Accounts or Opportunities in Your Territories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/tm2_view_accounts_in_territories.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.tm2_view_accounts_in_territories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0cfc5b8dc807c084bce5c8cbab1dbe1b8c5393e4c888d4bf4b4208b6e86c89d
description: Identify which accounts or opportunities are assigned to the territories you cover when you create a list view.
products:
  - Sales Cloud
release: "264"
---
# View a List of the Accounts or Opportunities in Your Territories

Identify which accounts or opportunities are assigned to the territories you cover when you create a list view.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34000e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34000e75 ">To view territories in all your organization’s territory models:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34000e75 ">Manage Territories AND View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34000e75 ">To view territories in your organization’s <kbd>Active</kbd> territory
              model:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34000e75 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34000e75 ">To view accounts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34000e75 ">Read on Accounts</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34000e75 ">To view opportunities:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34000e75 ">Read on Opportunities</td>

          </tr>
        </tbody>
      </table>

The My Territories filter shows accounts and opportunities that belong to the territories you’re assigned to. The My Territory Team’s filter shows accounts and opportunities for territories you’re assigned to and their descendant territories.

1. On the Accounts or Opportunities tab, begin creating a list view.
2. Give the view a name, and then specify My territories’ or My territory team’s in the filter criteria. Add other filters if you need them.
3. Choose other fields you want to filter on, then select any other fields you want the list view to show.
4. Save your changes.

#### See Also

- [How Do Permissions for Territories Affect Feature and Data Access?](https://help.salesforce.com/s/articleView?id=sales.tm2_how_access_permissions_work.htm&release=264.0.0&type=5 "Anticipate how permissions for Sales Territories affect administration and provide access to records and data.")
- [Create or Clone a List View in Lightning Experience](https://help.salesforce.com/s/articleView?id=xcloud.customviews_lex.htm&type=5&language=en_US)
- [Create a Custom List View in Salesforce Classic](https://help.salesforce.com/s/articleView?id=xcloud.customviews.htm&type=5&language=en_US)