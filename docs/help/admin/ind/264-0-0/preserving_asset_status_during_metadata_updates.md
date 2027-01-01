---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9aeb9e32350210af5b78ed77b9947bdc59aebc2894d929265681e15a0aa3402f
title: Preserve Asset Status During Metadata Updates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/preserving_asset_status_during_metadata_updates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.preserving_asset_status_during_metadata_updates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 385cb4d2487e4a387b2381288cfdca9792e01fd8efb64dd7e2242eda1c505712
description: Optimize your Move, Add, Change, Delete (MACD) processes by preventing unnecessary status changes on asset line items. You can now configure Industries CPQ to preserve the Existing status when MACD rules update attribute properties without altering the actual values.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Preserve Asset Status During Metadata Updates

Optimize your Move, Add, Change, Delete (MACD) processes by preventing unnecessary status changes on asset line items. You can now configure Industries CPQ to preserve the Existing status when MACD rules update attribute properties without altering the actual values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d397196e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d397196e73 ">Asset Permissions during Metadata Update</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d397196e73 ">CME Managed Package Permissions</td>

          </tr>
        </tbody>
      </table>

To streamline Order Management processing, the system distinguishes between data and metadata updates. Value modifications trigger a Change status, while metadata or property updates retain the Existing status. This feature ensures downstream systems focus solely on impactful data adjustments.

Configure the setting in the CPQ Configuration Setup to make sure that only actual data modifications trigger a Change status.

1. From the App Launcher, find and select **Vlocity CMT Administration**.
2. Under Custom Settings, click **CPQ Configuration Setup**.
3. Click **Add** to create a configuration setting.
4. Enter these details:
    1. **Name**: MACDLineItemActionStatus
    2. **Setup Value**: True
5. Save the changes.
    
    After you enable configuration, the system compare's original and current values during MACD operations to ensure only actual data modifications trigger a Change status.