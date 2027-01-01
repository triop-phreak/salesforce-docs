---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ae34f91f72b07449ec9cc652c9951eaabe1503362e3ebe8092f6f4daac311b9
title: Schedule a Sync Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_foundation_sync_data_schedule_resync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_sync_data_schedule_resync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50d0691c94d2b16d46c4bfba84ca615a60865a81ac16de5874307c1e8ec9c8db
description: You can schedule the sync process to occur once every 24 hours. If you don’t schedule a sync process, the system syncs data at midnight by default.
products:
  - Consumer Goods
release: "264"
---
# Schedule a Sync Process

You can schedule the sync process to occur once every 24 hours. If you don’t schedule a sync process, the system syncs data at midnight by default.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30271e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30271e66 ">To schedule a sync:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30271e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
2. Click **Manage** next to System Settings.
3. Click **New**.
4. Enter a name and description for the setting.
5. In Value, enter the time (in the 24-hour format) when you want to sync.
6. Save your changes.