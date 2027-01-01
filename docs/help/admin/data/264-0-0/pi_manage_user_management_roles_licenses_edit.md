---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 743c5e143113624039c73e2ce8648ae90933cf88d6fd9af818786e338c25a538
title: Edit a Role
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_manage_user_management_roles_licenses_edit.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_roles_licenses_edit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65f5c79230e6442f7611c93efdf28fa6c7b2a97e66ce126966a8674a65416574
description: Adjust the permissions or name of a role to change what its users can do in Apromore. Your changes apply to every user assigned to the role, so you update access for many users at once.
products:
  - Data 360
release: "264"
---
# Edit a Role

Adjust the permissions or name of a role to change what its users can do in Apromore. Your changes apply to every user assigned to the role, so you update access for many users at once.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d25318e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25318e58 ">To edit a role in <span>Apromore</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25318e58 ">Salesforce Admin Role permission and <span>Apromore</span> Manage Users</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)

Note If single sign-on (SSO) with role sync is enabled, changing a role name affects synchronization with the identity provider. You can't edit or delete standard roles. Apromore roles always sync automatically as permission sets in your connected Salesforce org. Because of this continuous sync, changing a custom role's name affects synchronization.

1. From the Apromore Portal, go to Settings, and then select **Manage users**.
2. On the User Manager page, click **Roles and Licenses**.
3. To edit a role, select the role, and then click the **Edit** icon.
4. Update the role name, or the permissions.
5. Click **Save**.