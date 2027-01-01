---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8aaa349e4025756f5cb528f1f36d7be7f1c9ef66e9c4b87953302d3238059f40
title: Pause Scheduled Backups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/backup_recover_pause_backups.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_pause_backups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4cf4be3d13ba1b38e79a2ad4f531badfa7b6e3ac59017d5d6d90a00dd72dd8ce
description: Pause and resume scheduled backups as needed. On-demand backups, compare, restore, and other app activities are still available when your scheduled backups are paused.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Pause Scheduled Backups

Pause and resume scheduled backups as needed. On-demand backups, compare, restore, and other app activities are still available when your scheduled backups are paused.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Backup &amp; Recover Data and Backup &amp; Recover Files add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d150078e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d150078e74 ">To pause scheduled backups:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d150078e74 ">Run Backup</td>

          </tr>
        </tbody>
      </table>

1. In Salesforce Backup & Recover Next, click the **Settings** tab.
2. From the navigation bar on the left, click **Schedule**.
3. Set Scheduled Backups to **Inactive**.

Scheduled backups no longer run automatically. To resume backups, switch Scheduled Backups back to **Active**.