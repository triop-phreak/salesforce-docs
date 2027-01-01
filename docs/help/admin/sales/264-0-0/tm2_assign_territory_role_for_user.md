---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bffb246ec5aefd4101caabcbd69522d8806c45010c14b518e5b9a3e1a366dc8
title: Assign Territory Roles to Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/tm2_assign_territory_role_for_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.tm2_assign_territory_role_for_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c73c51b4a3d3859214abf4d5d9da5a762a73bbe7f7c809bc2f3e61e63b00539
description: Assign territory roles to identify the roles of users within territories.
products:
  - Sales Cloud
release: "264"
---
# Assign Territory Roles to Users

Assign territory roles to identify the roles of users within territories.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic for some features and Lightning Experience for all features</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11246e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11246e72 ">To assign territory roles to users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11246e72 ">
              <p>View Setup and Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Territories</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Make sure that you’ve created a [Role in Territory picklist](https://help.salesforce.com/s/articleView?id=sales.tm2_create_role_in_territory_picklist.htm&release=264.0.0&type=5 "Specify which roles apply to users assigned to territories. Roles appear in the Role in Territory picklist for territory models in Active and Planning states.") so you have some roles to select for users.
2. Open the record of the territory where you want to assign territory roles.
3. In the Assigned Users list, click **Edit** next to the name of a user to whom you’re assigning a territory role.
4. From the Role in Territory picklist, select the user’s territory role.
5. Click **Save**.

#### See Also

- [How Do Permissions for Territories Affect Feature and Data Access?](https://help.salesforce.com/s/articleView?id=sales.tm2_how_access_permissions_work.htm&release=264.0.0&type=5 "Anticipate how permissions for Sales Territories affect administration and provide access to records and data.")