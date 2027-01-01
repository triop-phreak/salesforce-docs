---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fbe5e74a7b52f16c6157f3746cde17adea4e4f220cee31e3c9fab8da54a0fbe3
title: View Backup Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/backup_recover_view_backup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_view_backup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9cf6c7819e6c75ffb01b66cc7ef7f263eed05ce538cef458490814c3dfe5ca2
description: The Backup tab provides a full overview of all your backups. View backup information at a high level, or select a backup and see the included objects and details.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# View Backup Data

The Backup tab provides a full overview of all your backups. View backup information at a high level, or select a backup and see the included objects and details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Backup &amp; Recover Data and Backup &amp; Recover Files add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d160182e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d160182e74 ">To view backup data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d160182e74 ">View Backup Details</td>

          </tr>
        </tbody>
      </table>

1. Click the **Backup** tab to review when the backup started, its status, type, and the number of records and files in the backup. You can also see how many records were deleted, changed, or added since the last backup.
2. To see details about a backup, in the backup’s row, click !["Action Icon"](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/action_menu.png), and then click **View Backup**.
3. On the backup detail page, review information about the objects in the backup, including their backup status and the number of records and files for each object. You can also see how many of the object’s records were deleted, changed, or added since the last backup.

Backups can be labeled to identify them more easily. The labels can be edited or removed from the Backup List. In a backup’s row, click !["Action Icon"](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/action_menu.png), and then click **Edit Label**.

- **[Cancel a Running Backup](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_cancel_backup.htm&release=264.0.0&type=5)**  
    Stop a running backup in Salesforce to fix an error in production data or modify default backup options.
- **[Run a Backup On Demand](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_backup_on_demand.htm&release=264.0.0&type=5)**  
    Aside from scheduled backups, you can start backups on demand in Backup & Recover Next up to three times a day. Run a backup on demand before or after a deployment or maintenance, or any time an additional recovery point is needed.
- **[Manage Customer PII with Data Privacy Requests](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_data_privacy.htm&release=264.0.0&type=5)**  
    Data privacy requests help you protect a customer’s personal data throughout your backup history. Create requests in Backup & Recover Next to apply the required privacy protection to every backed-up instance of a record.