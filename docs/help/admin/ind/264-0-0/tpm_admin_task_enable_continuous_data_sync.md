---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be843591195bcd23804eb43e121b10a42c61cc80d4671ea165d7fc3f1d004c71
title: Enable Continuous Data Sync for Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_task_enable_continuous_data_sync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_enable_continuous_data_sync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3711ec7ee54cb897d2bc2d564c2b0cd236eb8071d6c826a0f762189785a1ed0
description: Continuous data sync ensures that data syncs are triggered from the backend to off-platform whenever data changes.
products:
  - Consumer Goods
release: "264"
---
# Enable Continuous Data Sync for Objects

Continuous data sync ensures that data syncs are triggered from the backend to off-platform whenever data changes.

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
      </table>

1. From the App Launcher, find and select **SF Data Sync**.
2. Click **Start Continuous Sync**.
    
    The system synchronizes all objects by default.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note
    
    You can verify the status of SFDataSyncWorker from Batch Run Status. From the App Launcher, find and select **Batch Run Status**. Verify that the Batch State of SFDataSyncWorker is set to Done.