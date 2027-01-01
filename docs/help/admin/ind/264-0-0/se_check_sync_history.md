---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3578adff1da56f5c8535346349cefb2e98290e54a312e5ece2add388e8b88d05
title: Check Sync History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_check_sync_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_check_sync_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05d8a50bb217ab08051645717b2da49e7efc1e6c83ed23f9a88090d18051ba55
description: View, filter, and export sync history logs and KPIs to monitor and troubleshoot mobile app sync performance.
products:
  - Consumer Goods
release: "264"
---
# Check Sync History

View, filter, and export sync history logs and KPIs to monitor and troubleshoot mobile app sync performance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
                <strong>Unlimited</strong> editions with Consumer Goods
                Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
                licenses.
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5120e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5120e68 ">To get sync history logs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5120e68 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Sync Management**.
2. Click **Sync History**.
3. Select the appropriate filter.
    
    History Logs appear based on the selected filters.
4. To export the list of logs, click **Export as CSV**.
5. To view the sync history details of a device, perform these steps.
    
    1. Click ![Down arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_sync_mgmt-264-0-0-production-enus/dad5ce71-da84-4729-a755-bf10a3807f79/consumer_goods_retail_sync_mgmt/images/cg_down_arrow.png) and select **View Details** for the device.
    
    1. From the Detailed Logs column, click **View Details** for the device.
        
        The View Details option is available only if Sync History Details are available for a mobile device. The Sync History Details are available for a mobile device when the Trace mode is activated from the Trace Mode Duration for the mobile device and the Log Area for trace mode is set as All or as Synchronization.
    2. Select the appropriate [filter](https://help.salesforce.com/s/articleView?id=ind.se_synchistory_details_filters_section.htm&type=5&language=en_US).
        
        Detailed history logs appear based on the selected filters.
    3. To export the list of logs, click **Export as CSV**.
    4. To view the event log for a device, click ![Down arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_sync_mgmt-264-0-0-production-enus/dad5ce71-da84-4729-a755-bf10a3807f79/consumer_goods_retail_sync_mgmt/images/cg_down_arrow.png) and select **View Logs** for the device.
6. To view the KPIs of a sync record, click ![Down arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_sync_mgmt-264-0-0-production-enus/dad5ce71-da84-4729-a755-bf10a3807f79/consumer_goods_retail_sync_mgmt/images/cg_down_arrow.png) and select **View KPIs** for the sync record. The [Sync History KPIs](https://help.salesforce.com/s/articleView?id=ind.se_synchistory_historykpis_overview.htm&type=5&language=en_US) page shows details about the data processed in the sync record instance.