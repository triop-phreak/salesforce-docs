---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 385dfe3b40b6b428803b1557faaca5b4ea7304b0040b804e4623b074ffcf9a09
title: Exclude Objects from Backups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/backup_recover_exclude_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_exclude_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79c36756765a2b6803a3996a35a2f4c295cfd2080c15073c83b86922499da95c
description: Set up exclusion rules to customize and optimize your backup strategy. These rules define which Salesforce objects to exclude from backups, minimizing backup time and ensuring that backups only include essential data. Also use these rules to exclude data from your backup to conform with data security policies.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Exclude Objects from Backups

Set up exclusion rules to customize and optimize your backup strategy. These rules define which Salesforce objects to exclude from backups, minimizing backup time and ensuring that backups only include essential data. Also use these rules to exclude data from your backup to conform with data security policies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Backup &amp; Recover Data and Backup &amp; Recover Files add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d201780e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d201780e74 ">To exclude objects from a backup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d201780e74 ">Manage Backup Exclusions</td>

          </tr>
        </tbody>
      </table>

1. In Salesforce Backup & Recover Next, click the **Settings** tab.
2. From the navigation bar on the left, click **Backup Exclusions**.
3. Click **Add Rule**.
4. From the Type dropdown, select **Object**.
5. Search for the object in the Name field.
6. Select a reason for the exclusion.
7. Click **Add**.

The selected object is added to the Backup Exclusion list.