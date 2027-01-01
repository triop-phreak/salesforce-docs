---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 773f408455e58a6bc63f53f247d9c14641f939459383367b12d2825a887cb3ca
title: Delete a Role
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_manage_user_management_roles_licenses_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_roles_licenses_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8583cc7e5cd6e87a384018b7157f1aa5a8b7a914d02f45497df59519d2ffba84
description: Delete a role to remove it when it's no longer needed. Reassign its users to another role first, so they don't lose the permissions they still need.
products:
  - Data 360
release: "264"
---
# Delete a Role

Delete a role to remove it when it's no longer needed. Reassign its users to another role first, so they don't lose the permissions they still need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d20578e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e55 ">To delete a role in <span>Apromore</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e55 ">Salesforce Admin Role permission and <span>Apromore</span> Manage Users</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)

Note Standard roles can't be edited or deleted. You can delete custom roles, but the system prevents you from deleting a role if it's the only one that has the Manage users permission.

1. From the Apromore Portal, go to Settings, and then select **Manage users**.
2. On the User Manager page, click **Roles and Licenses**.
3. Select a role, and then click **Delete**.