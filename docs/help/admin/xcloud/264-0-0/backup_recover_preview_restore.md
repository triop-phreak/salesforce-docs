---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 473652f4c38ff69a5cfc980589add4e4161845def1b5b0b0611fff99833d2e18
title: Preview Your Restore
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/backup_recover_preview_restore.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_preview_restore.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b4f5e9931dc2c6c7348772e9913cfb0e5ea77839ea374655475b950d357fc1a
description: When you restore data from a backup, you can select an object hierarchy depth to include child objects of that depth in the restore. To review all the child objects included in the restore before confirming the restore, do a preview restore.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Preview Your Restore

When you restore data from a backup, you can select an object hierarchy depth to include child objects of that depth in the restore. To review all the child objects included in the restore before confirming the restore, do a preview restore.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Backup &amp; Recover Data and Backup &amp; Recover Files add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d117208e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117208e74 ">To run restore:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117208e74 ">Run Restore</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117208e74 ">To view restore results:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117208e74 ">View Restore</td>

          </tr>
        </tbody>
      </table>

1. From a compare report, select the object you want to restore.
2. Select the records to restore.
3. Click **Save**.
4. Click **Preview Restore**.
5. Click the **Objects Hierarchy** tab and select the object level depth.
    
    Select
    
    **No Hierarchy** to not include child objects.
6. Confirm that:
    1. Email Deliverability is disabled.
    2. Validation rules, triggers, and workflows are disabled.
7. Click **Preview Restore**. A new restore activity is created as the system automatically identifies the child objects.
8. When the preview restore is complete, open the restore activity from the activities list.
9. From the list on the left, view the objects included in the restore.
    1. If any objects failed to load, click **Reload Objects** to try again. Objects that don’t load aren't restored.
10. Click **Restore**.

The restore begins. When completed, the restore results are available in the activity.