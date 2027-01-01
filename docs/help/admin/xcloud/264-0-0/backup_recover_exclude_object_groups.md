---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52bdcc2902e4831e27712005217ed978ab97c90df6b6efb9da6febb1349ddddc
title: Exclude Object Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/backup_recover_exclude_object_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_exclude_object_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1b86902bceb0a98273581f4ea352fc8c57f8d5e22d28c4420d3f4cbf21126b8
description: Within Backup & Recover Next are different object groups that we recommend excluding. When creating an exclusion rule, you can select to exclude these groups, rather than exclude each object individually.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Exclude Object Groups

Within Backup & Recover Next are different object groups that we recommend excluding. When creating an exclusion rule, you can select to exclude these groups, rather than exclude each object individually.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Backup &amp; Recover Data and Backup &amp; Recover Files add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d119627e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119627e74 ">To exclude object groups from a backup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119627e74 ">Manage Backup Exclusions</td>

          </tr>
        </tbody>
      </table>

We exclude History, Share, and Feed objects by default because they’re not required for a successful recovery.

- History tables capture and store historical data for each record. Salesforce automatically creates these tables, which are often large, and they can’t be restored (read-only).
- Share tables are recreated automatically when restoring data, unless they have manual share rules.
- Feed tables are captured by the FeedItem. When an object is restored, its FeedItem objects also restore automatically. Restoring the feed table results in duplicate data and longer backup times.

1. In Salesforce Backup & Recover Next, click the **Settings** tab.
2. From the navigation bar on the left, click **Backup Exclusions**.
3. Click **Add Rule**.
4. From the Type dropdown, select **Object Group**.
5. Select the object group from the Name menu.
6. Select a reason for the exclusion.

The selected object group is added to the Backup Exclusion list.