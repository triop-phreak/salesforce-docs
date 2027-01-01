---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6129458d92a076b0eb8f93d3b040db03c1554b1cf926f982df7ff5001a3fc6c8
title: Add a Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_manage_user_management_groups_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_groups_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f98c9f73654965a900ce34c03d85ff65982ef97795f2bf59e98dbdacbc80c73
description: Simplify access management by organizing users into groups that share access to folders and files. Create internal groups directly in Apromore, or import Salesforce groups to automatically apply inherited access rights.
products:
  - Data 360
release: "264"
---
# Add a Group

Simplify access management by organizing users into groups that share access to folders and files. Create internal groups directly in Apromore, or import Salesforce groups to automatically apply inherited access rights.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d27113e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27113e58 ">To create or import groups in <span>Apromore</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27113e58 "><span>Apromore</span> Manage Users</td>

          </tr>
        </tbody>
      </table>

Users can belong to multiple groups. You can work with two types of groups: internal groups and Salesforce groups.

- Create and manage internal groups entirely within Apromore. Admins can create, view, update, and delete these groups to organize access.
- Import Salesforce groups from your identity provider. These groups are read-only in Apromore and sync automatically with any updates from Salesforce, and existing registered users are assigned to them automatically. Deleting an imported group in Apromore removes only the synchronization, and the group continues to exist in Salesforce. However, deleting a Salesforce group directly in Salesforce automatically deletes the group in Apromore.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)

Note You can share an asset with a group, and every user assigned to that group gains access, or with individual users, even if they aren't in the group.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)

Note For an imported Salesforce group, the group name matches the name in Salesforce, the Info type shows **Salesforce**, the Approver groups value is empty by default, and the Created date is the date the group was imported into Apromore.

![The Groups page of the User Manager with the Add group menu open, showing the Create internal group and Import from Salesforce options.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/user_manager_add_group_menu.png)

1. From the Apromore Portal, go to Settings, and then select **Manage users**.
2. On the User Manager page, click the **Groups** icon.
3. To add a new group, click **Add group**.
4. To add an internal group, complete these steps.
    1. Click **Create internal group**.
    2. Enter a group name.
    3. Click **Add user**.
    4. Select one or more users, and then click **Add**.
    5. Save the changes.
5. To import a Salesforce group, complete these steps.
    1. Click **Import from Salesforce**.
        
        Imported Salesforce groups are read-only in Apromore and sync automatically with any updates from Salesforce.
    2. In the Import groups from Salesforce window, select one or more groups, and then click **Import**.
        
        To select every group in the list, use the select-all checkbox in the header. Groups that are already imported appear selected and unavailable, so you can't import them again.
        
        ![The Import groups from Salesforce window, showing a search field, a sort option, and a list of two Salesforce groups. The Cancel and Import buttons are at the bottom.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/user_manager_import_salesforce_groups.png)