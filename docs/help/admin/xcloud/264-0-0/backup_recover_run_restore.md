---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a0a3da7c3a1e189bb10aee3b1a33597ecec5c2f40c620a30a129210848e536c
title: Restore without Previewing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/backup_recover_run_restore.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_run_restore.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66610a0863a5b4f321ca42d11836110d8934d50d22421a78e59754ee4faf4632
description: Skip the preview and run a restore without reviewing the records included.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Restore without Previewing

Skip the preview and run a restore without reviewing the records included.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Backup &amp; Recover Data and Backup &amp; Recover Files add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d129124e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d129124e74 ">To run restore:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d129124e74 ">Run Restore</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d129124e74 ">To view restore results:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d129124e74 ">View Restore</td>

          </tr>
        </tbody>
      </table>

1. From a compare report, select the object you want to restore.
2. Select the records to restore.
3. Click **Save**.
4. Click **Restore**.
5. Click the **Objects Hierarcy** tab and select the object level depth.
    
    To not insert any child object records, select
    
    **No Hierarchy**.
6. Confirm that:
    1. Email Deliverability is disabled.
    2. Validation rules, triggers, and workflows are disabled.
7. Click **Restore**.

The restore begins. When completed, the restore's results are available in the activity list.