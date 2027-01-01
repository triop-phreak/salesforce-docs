---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f3e823d8769c3c55fc0554753fcd8f1819466004a238a71e1c985d057bf9b23
title: Manually Initiate Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_foundation_sync_data_adhoc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_sync_data_adhoc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2fd7239dece0e16fa911fe596b757c33ebc09d64969ad730263a3c49e6cfce10
description: Manually sync or re-sync selected objects with CG Processing Service, or turn on continuous sync to run the process on a set schedule.
products:
  - Consumer Goods
release: "264"
---
# Manually Initiate Sync

Manually sync or re-sync selected objects with CG Processing Service, or turn on continuous sync to run the process on a set schedule.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d106360e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106360e66 ">To configure manual sync:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106360e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

When you sync, all created, updated, or deleted records for selected objects are synced with CG Processing Service. When you re-sync, the existing CG Processing Service records for selected objects are deleted and all records for selected objects are synced.

For both sync or a re-sync process, records are synced for selected objects, and if objects aren’t selected, records are synced for all objects.

We recommend using re-sync every 24 hours or when you face configuration-related issues. You can also configure continuous sync.

When you configure continuous sync, a scheduled Apex job runs at intervals to start the sync or re-sync process. By default, the interval is set as 10 minutes for sync and 24-hours for re-sync. You can change the interval time from the Sync\_Offset system setting.

To initiate the sync:

1. From the App Launcher, find and select **SF Data Sync**.
2. Select the objects that you want to sync or re-sync.
3. Perform one of these steps.
    - To sync data one time, click **Sync** or **Re-Sync**.
    - To sync data continuously, click **Start Continuous**.