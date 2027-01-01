---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c0705e506191b25ba48f8eda301064a02b0058b6853d63f596594881f083868
title: Assign Accounts Directly to Territory Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/tm2_assign_accounts_manually.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.tm2_assign_accounts_manually.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aed0fcf0daa99e4c863f2ce1e46e3bf146288216b0643f83f09b31291d794746
description: Control territory assignments for accounts that possess unique characteristics and therefore can’t be assigned by rules.
products:
  - Sales Cloud
release: "264"
---
# Assign Accounts Directly to Territory Records

Control territory assignments for accounts that possess unique characteristics and therefore can’t be assigned by rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic for some features and Lightning Experience for all features</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61711e73">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61711e73 ">To assign accounts manually within your territories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61711e73 ">
              <p>View Setup and Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Territories</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the territory model hierarchy, open the territory where you want to assign one or more accounts.
2. On the territory’s detail page, in the Manually Assigned Accounts related list, click **Add Accounts** to see a list of your accounts. You can adjust the list view.
3. In the Available related list, select the checkbox for each account you want to assign. To view more records, click **More** beneath the list.
    
    Each selected account appears in the Selected related list.
4. Click **Assign**.

#### See Also

- [How Do Permissions for Territories Affect Feature and Data Access?](https://help.salesforce.com/s/articleView?id=sales.tm2_how_access_permissions_work.htm&release=264.0.0&type=5 "Anticipate how permissions for Sales Territories affect administration and provide access to records and data.")