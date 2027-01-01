---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: daff346e5e22a992a594513666a24f10c28283a372890909c928b36bdb4d00a9
title: Assign Users to Territories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/tm2_assign_users_to_territories.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.tm2_assign_users_to_territories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4c5cbcaca5337237a93e231416e189528348b38625d2275ad28ef40c1183d74
description: Give users access to records within the territories where they sell your company’s products and services. Assigned users get access to records after you change the model’s state from Planning to Active.
products:
  - Sales Cloud
release: "264"
---
# Assign Users to Territories

Give users access to records within the territories where they sell your company’s products and services. Assigned users get access to records after you change the model’s state from Planning to Active.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic for some features and Lightning Experience for all features</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20871e73">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20871e73 ">To assign users to territories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20871e73 ">
              <p style="margin-bottom:0;">Manage Territories</p>
            </td>

          </tr>
        </tbody>
      </table>

The number of users assigned to territories can impact performance. If you assign more than 300 users to territories, test thoroughly for performance issues. To improve performance, reduce the number of users per territory.

1. From the territory model hierarchy, open the territory where you want to assign users.
2. On the territory’s detail page, in the Assigned Users related list, click **Manage Users**.
3. On the Assign Users page, select or search for the user you want to add.
4. Click **Save**.

#### See Also

- [How Do Permissions for Territories Affect Feature and Data Access?](https://help.salesforce.com/s/articleView?id=sales.tm2_how_access_permissions_work.htm&release=264.0.0&type=5 "Anticipate how permissions for Sales Territories affect administration and provide access to records and data.")
- [_Designing Record Access for Enterprise Scale_: Group Membership Locking](https://developer.salesforce.com/docs/atlas.en-us.draes.meta/draes/draes_group_membership_locking.htm)