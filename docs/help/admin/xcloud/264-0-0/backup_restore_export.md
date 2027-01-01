---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c16afb41aedda6cf7085ccbf074fad66a5d22a7b3c069ff6e28e4eb916fc702
title: Export Data from a Backup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/backup_restore_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.backup_restore_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02f858d88b92b412f70e30d627622e45f0cf80b848d78142a1874c9b3a212e82
description: You can export data from backups made with the Salesforce Backup app. Exports are helpful when you want to reference historical data, values, or information models. You can also use exported backups to complete larger or more complex data restoration projects.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Export Data from a Backup

You can export data from backups made with the Salesforce Backup app. Exports are helpful when you want to reference historical data, values, or information models. You can also use exported backups to complete larger or more complex data restoration projects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Backup &amp; Recover add-on license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d104979e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104979e69 ">To restore records on all objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104979e69 ">Read, Create, and Edit on each object</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104979e69 ">To restore only existing records on objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104979e69 ">Edit on each object</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104979e69 ">To restore only deleted records on object:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104979e69 ">Create on each object</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104979e69 ">To restore files:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104979e69 ">
              <p>Manage Users </p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

- **[Export Object Data and Related Records from a Backup](https://help.salesforce.com/s/articleView?id=xcloud.backup_restore_export.htm&release=264.0.0&type=5)**  
    You can export object data and related records. Use this method if a schema change, such as a new or deleted field, prevents a record from being automatically restored.
- **[Export Files from a Backup](https://help.salesforce.com/s/articleView?id=xcloud.backup_restore_export.htm&release=264.0.0&type=5)**  
    To review or restore files backed up with the Salesforce Backup managed package, first export them. You can review exported files, or import them with a tool of your choice.

## Export Object Data and Related Records from a Backup

You can export object data and related records. Use this method if a schema change, such as a new or deleted field, prevents a record from being automatically restored.

1. From the App Launcher, find and select **Backup and Restore**.
2. From the Restore tab, select an object and restore filters.
3. Click **Show Backups**.
4. Select any related records that you want to include in your export, and then click **Next**.
5. Optionally, select related object data.
6. Click **Export**, and confirm your choice.
    
    The export begins. Review the export’s status on the Logs page. You receive an email when your export finishes.

Exported CSV files save to Files in Salesforce. Larger files take longer to download. After your download finishes, review and import the data with a tool such as Data Loader or the Data Import Wizard.

## Export Files from a Backup

To review or restore files backed up with the Salesforce Backup managed package, first export them. You can review exported files, or import them with a tool of your choice.

Make sure to review your available file storage before you start. When you export files from a backup, it adds those files back to your Salesforce org and consumes file storage. Existing versions of those files aren’t deleted.

1. In the Salesforce Backup app, on the Restore & Export tab, select **Export Files**.
2. Click **Show Backups**.
3. In the window that opens, confirm your choice.
    
    An export of all of your file backups begins. Review the export’s status on the Logs page. When the download finishes, you receive an email.
4. Download the ZIP file directly from your email, or follow the link to preview your file in Salesforce.
    
    The export begins. Review the export’s status on the Logs page. You receive an email when your export finishes.

Exported files are available in your Files in Salesforce.