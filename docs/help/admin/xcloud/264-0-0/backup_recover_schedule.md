---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72948c4afa02dfaa8062e95cc64daebf889d15c68c985b5f199a1438bf5dc770
title: Schedule When Your Backup Runs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/backup_recover_schedule.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_schedule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0a2a08c56dd3954ffd5ca07c278a34cdc7d11a2899753e0b5fd132dbeb6cc5c
description: To minimize the impact on your business, choose when your backups start and how often they run. You can run backups up to 24 times a day.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Schedule When Your Backup Runs

To minimize the impact on your business, choose when your backups start and how often they run. You can run backups up to 24 times a day.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Backup &amp; Recover Data and Backup &amp; Recover Files add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d115203e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115203e74 ">To change to the backup schedule:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115203e74 ">Manage Backup Schedule</td>

          </tr>
        </tbody>
      </table>

1. In Salesforce Backup & Recover Next, click the **Settings** tab.
2. From the navigation bar on the left, click **Scheduled Backups**.
3. Choose a backup **Frequency**.
    
    Only the first backup of the day includes special objects. For more information on these objects, see [Salesforce Backup & Recover Next Considerations](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_considerations.htm&release=264.0.0&type=5 "Before using Salesforce Backup & Recover Next, review these considerations.")
4. Select the **Time (UTC)** to run backups.

- **[Pause Scheduled Backups](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_pause_backups.htm&release=264.0.0&type=5)**  
    Pause and resume scheduled backups as needed. On-demand backups, compare, restore, and other app activities are still available when your scheduled backups are paused.