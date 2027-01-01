---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32499a0d18d4a57073b2d406f9ca0743450d956cfedcc0a9bcf4af048b20708b
title: Include Objects or Object Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/backup_recover_include_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_include_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d36de1dace764590829c850e5420a65bda611cffe1cba6c61b29d4627849ebca
description: Remove exclusion rules that you created to include objects or object groups in future backups.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Include Objects or Object Groups

Remove exclusion rules that you created to include objects or object groups in future backups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Backup &amp; Recover Data and Backup &amp; Recover Files add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19793e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19793e74 ">To include objects and object groups from a backup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19793e74 ">Manage Backup Exclusions</td>

          </tr>
        </tbody>
      </table>

1. In Salesforce Backup & Recover Next, click the **Settings** tab.
2. From the navigation bar on the left, click **Backup Exclusions**.
3. On an exclusion rule row, click !["Action Icon"](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/action_menu.png) and then select **Remove Rule**.
4. Click **Remove** to confirm that you want to remove the exclusion rule.

The selected object or object group is removed from the Backup Exclusion list.