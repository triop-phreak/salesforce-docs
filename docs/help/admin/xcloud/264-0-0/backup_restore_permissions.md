---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db7e41c67801b7fe1ba49b7f58e8488d9b71b8e734b5e3e973e1083657ef1270
title: Assign the Salesforce Backup License and Permission Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/backup_restore_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.backup_restore_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88479801f9600e417c5078c1e8430fb8bd557b7ab48f89a324ddd40b83f66f04
description: Give users access to the Salesforce Backup app. Then assign them permission to back up and restore data on specific objects.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Assign the Salesforce Backup License and Permission Set

Give users access to the Salesforce Backup app. Then assign them permission to back up and restore data on specific objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Backup &amp; Recover add-on license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d66193e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66193e72 ">To assign permission sets:

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66193e72 ">
              <p>Assign Permission Sets </p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66193e72 ">To edit object permissions:

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66193e72 ">
              <p>Manage Profiles and Permission Sets </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize
                Application</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Salesforce Backup. Read about Backup & Recover in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

Salesforce Backup requires access to Salesforce data when creating copies of data for backup and when updating or creating records during restore operations. Configure the permissions of the individual user who has Salesforce admin access to Salesforce Backup, initiates backup and restore operations, and assigns permissions to the integration user. To avoid complications when an integration user is replaced or removed, we recommend that the integration user be a technical or non-named account.

1. From Setup, in the Quick Find Box, enter `Users`, and then select **Users**. Select the users that you want to grant access to Salesforce Backup.
2. From Permission Set License Assignments, click **Edit Assignments**, and select **Backup and Restore User Permission Set License**. Save your work.
    
    You can now assign the BackupRestore permission set to users.
3. From Setup, in the Quick Find Box, enter `Users`, and then select **Users**. Select the users that you want to grant access to Salesforce Backup.
4. From Permission Set Assignments, click **Edit Assignments**.
5. Under Available Permission Sets, select **BackupRestore**, click **Add**, and then save your work.
6. Give users access to the objects that they plan to manage in Salesforce Backup.
    - [Edit object permissions in profiles](https://help.salesforce.com/s/articleView?id=platform.perm_sets_object_perms_edit.htm&type=5&language=en_US).
    - [Create a permission set](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&type=5&language=en_US) with the relevant object-level permissions and assign it to users.

Confirm that permissions were assigned correctly. To identify your current integration user, go to the Logs tab and review the Created By column of the most recent activity logs.

Use this reference table to match the correct object permission for different backup and restore tasks.

 
| User Task | Object Permission |
| --- | --- |
| Back up records | Read |
| Restore records | Read, create, and edit |
| Restore only existing records | Edit |
| Restore only deleted records | Create |