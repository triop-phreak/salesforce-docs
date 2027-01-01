---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e80cbaccb3a913cbfdf77cd09f91fc22f83e4f221ee69f3b3366a499f6259ff8
title: Restore Specific Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/backup_recover_restore_specific_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_restore_specific_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2719c46fbec0bac5e04deadf42049941c4f50d5258ac607a2d24f5535f664966
description: To avoid overwriting valid changes in objects you restore, select specific fields to restore.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Restore Specific Fields

To avoid overwriting valid changes in objects you restore, select specific fields to restore.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Backup &amp; Recover Data and Backup &amp; Recover Files add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23750e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e74 ">To run restore:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e74 ">Run Restore</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e74 ">To view restore results:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e74 ">View Restore</td>

          </tr>
        </tbody>
      </table>

1. From a compare report, select the object you want to restore.
2. Click the settings icon and select **Fields to Restore**.
3. To only include fields with detected changes, select **Only include changed fields**.
4. Under **Excluded fields**, select all the fields to include and move them to **Included fields**.
5. Click **Save**.
6. Continue to preview restore or restore the object.

Only fields in the Included fields list are restored.