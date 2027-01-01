---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d7e94fc6236f4ffdc649a238d5e74ca26616b5b96d1b91d0f2a6939c6f1f192
title: Enable External Change Data Capture and Tracking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/external_object_change_tracking_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.external_object_change_tracking_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fdb4c57b4049718ce305c45293719f85592783317dd89bf03ed663ba5320192c
description: Enable external change data capture for the data source and each external object that you want to monitor.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Enable External Change Data Capture and Tracking

Enable external change data capture for the data source and each external object that you want to monitor.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d144012e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d144012e38 ">To create or edit external objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d144012e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter External Data Sources in the Quick Find box, then select **External Data Sources**.
2. Click **Edit**, and select **Eligible for External Change Data Capture**.
3. Click **Save**.
4. From the External Objects list , select the external object that you want to track.
5. Click **Edit**, and select **Track Data Changes**.
6. Click **Save**.

After you enable change tracking, a publication channel is created under the topic for the external object. For example, `/data/Object Name__ChangeEvents` appears as `/data/Products__ChangeEvents`, where Product is the object name.