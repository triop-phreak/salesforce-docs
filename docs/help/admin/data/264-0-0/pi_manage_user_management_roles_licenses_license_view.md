---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ad0af7fc98de5c06d99e0e21fbdbfdce1aaa7184958402c0e941959d96cf11f
title: View License Information
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_manage_user_management_roles_licenses_license_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_roles_licenses_license_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d845e3a482ce312579cded7086601dc7505f0a5ae33db5fa666e9ea1190cb68
description: View license information to see each license type and how many licenses are in use. Check the Assigned and Max counts to confirm available licenses before you assign roles to users.
products:
  - Data 360
release: "264"
---
# View License Information

View license information to see each license type and how many licenses are in use. Check the Assigned and Max counts to confirm available licenses before you assign roles to users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d30449e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30449e55 ">To view license information in <span>Apromore</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30449e55 "><span>Apromore</span> Manage Users</td>

          </tr>
        </tbody>
      </table>

1. From the Apromore Portal, go to Settings, and then select **Manage users**.
2. On the User Manager page, click **Roles and Licenses**.
3. Go to the Licenses tab and review license information.

The Licenses tab shows these details.

- Name: The license type, such as Admin, Analyst, Model Designer, Model Viewer and Viewer.
- Created roles: The roles created from each license.
- Assigned/max counts for each license: Number of users using the license (Assigned) and the total licenses available in your org (max). The Free license shows a max of **unlimited**.
- User assignments per license: Users assigned to each license, shown with their roles in the license side panel.