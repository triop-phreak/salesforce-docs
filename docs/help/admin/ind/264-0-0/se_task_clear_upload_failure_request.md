---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92842892ccde3b979658140c30f458c3893504532d2c3bad0420b88f5cdb6950
title: Remove Files That Don’t Upload by Using Clear Upload Failure Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_task_clear_upload_failure_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_task_clear_upload_failure_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b3038c4884884cb88840dc73652da0752792b47cf69181398f9c9cda8c27b09
description: Use a Clear Upload Failure request to remove records that repeatedly fail to upload from a mobile device.
products:
  - Consumer Goods
release: "264"
---
# Remove Files That Don’t Upload by Using Clear Upload Failure Requests

Use a Clear Upload Failure request to remove records that repeatedly fail to upload from a mobile device.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6425e68">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6425e68 ">To check device logs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6425e68 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

Field reps can’t delete records that don’t get uploaded even after multiple syncs. But you can zip and attach such records, for multiple mobile devices, to the installation record, and then remove the records from the mobile device’s database.

1. From the App Launcher, find and select **Sync Management**.
2. Click the **Remote Request** tab.
3. Click **New**.
4. From the Pending Remote Requests list view, click **New**.
5. Click **Clear Upload Failures**, and then click **Next**.
6. Select the mobile devices that have files that aren’t uploading.
7. To filter the records that you want to zip, in the Clear Records Till section, select the time and date.
8. To trigger the clear upload failure request, save your changes.
    
    The Pending Remote Requests list shows the requests. To see the requests in a mobile device, view the Pending Requests list in the Remote Request section of the Device Details Edit page.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_sync_mgmt-264-0-0-production-enus/dad5ce71-da84-4729-a755-bf10a3807f79/images/icon_note.png)
    
    Note You can trigger only one Clear Upload Failure request per mobile device. If multiple Clear Upload Failure requests are triggered per mobile device, the pending requests for the selected mobile devices are deleted and a new Clear Upload Failure request is triggered.

To reset the device status, in the Device Status Overview page, select the device and click **Reset Status**. If all records are synced successfully, the device status is green. If there are any errors, the device status appears in red and you can review the new error.