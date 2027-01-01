---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f8419c468db8823fabc3074d98f9ef3ba328ffdf2c0748596b3f598824df3c3
title: Get Device Status Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_check_device_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_check_device_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84ec15f0462f1ced405612e625fc2e196de1205785e47dd9db5cbe824081c2a2
description: From the device details overview page, reset the status of all devices, access the Device KPI Tracing page, access the Device Detail Edit page, and reset the status of devices.
products:
  - Consumer Goods
release: "264"
---
# Get Device Status Overview

From the device details overview page, reset the status of all devices, access the Device KPI Tracing page, access the Device Detail Edit page, and reset the status of devices.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6685e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6685e69 ">To get a device status overview:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6685e69 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Sync Management**.
2. Click **Device Status Overview**.
    
    A maximum of 50 records are displayed.
3. To reset the status of the devices, perform one of these actions:
    - To reset the status of all the devices, click **Reset Status**.
    - To reset the status of one device, click ![Down arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_sync_mgmt-264-0-0-production-enus/dad5ce71-da84-4729-a755-bf10a3807f79/consumer_goods_retail_sync_mgmt/images/cg_down_arrow.png) for the device, and then click **Reset Status**.
4. To access the KPI Tracing page of a device, click ![Down arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_sync_mgmt-264-0-0-production-enus/dad5ce71-da84-4729-a755-bf10a3807f79/consumer_goods_retail_sync_mgmt/images/cg_down_arrow.png) for the device, and then click **Api kpi**.
5. To access the Device Details Edit page of a device, click the name of the device.
    1. To create a remote request, from the Remote Request section, select the appropriate option, select the associated parameter, and then save your changes.
    2. To see the details of a remote request, from the Pending Request section, click the name of the request.
        
        The request details appear on a separate page.
    3. To see the history of a remote request, from the Request History section, click the request.
        
        The request details appear on a separate page.