---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8baa877aa703b5bf7d442c4adc6417c1d436c7bf330aae3359d7c1bb98838e2
title: Enable Backups in Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/backup_recover_enable_backup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_enable_backup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15229e95e568297b05d31a965859effc459cef160f41770122cf2ee57993a836
description: After configuring your backup settings, enable backups for your org and run your first backup.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Enable Backups in Salesforce

After configuring your backup settings, enable backups for your org and run your first backup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Backup &amp; Recover Data and Backup &amp; Recover Files add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d107829e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107829e74 ">To enable backups:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107829e74 ">Run Backup</td>

          </tr>
        </tbody>
      </table>

1. In Salesforce Backup & Recover Next, click the **Backups** tab.
2. Click **Start Backing Up Now**.

Your initial backup starts immediately and, when complete, backups continue to run daily.

- **[Troubleshoot Salesforce Backup & Recover Next](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_backup_errors.htm&release=264.0.0&type=5)**  
    If a backup or an object in a backup fails, use these error messages to find the cause and resolve the problem.