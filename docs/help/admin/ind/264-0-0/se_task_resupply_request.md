---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ccb946bd196a67bd12ef75afa85b10dfc029d1429df67e5637c58cf627fafadf
title: Download Data for Tracked Objects by Using Resupply Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_task_resupply_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_task_resupply_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 564e6905702acc011a7a90a62180c2402cd2015a080786f273d57a3fb6b01796
description: You can use resupply requests to trigger a sync that downloads data for tracked objects for multiple mobile devices.
products:
  - Consumer Goods
release: "264"
---
# Download Data for Tracked Objects by Using Resupply Requests

You can use resupply requests to trigger a sync that downloads data for tracked objects for multiple mobile devices.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5552e68">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5552e68 ">To check device logs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5552e68 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Sync Management**.
2. Click the **Remote Request** tab.
3. Click **New**.
4. Select **Resupply**, and then click **Next**.
5. Select **Client App Id** or **Configuration** that is assigned to a mobile device.
    
    When you select a client app ID, the Connected Device(s) list shows the associated mobile devices.
6. Select the mobile devices that you want to download data for.
7. Select the tracked objects that you want to download data for.
    
    The Active Tracked Object(s) list shows a list of the active tracked objects that’s applicable for the selected mobile devices.
8. Select one or more active tracked objects.
9. To trigger the resupply request, save your changes.
    
    The Pending Remote Requests list shows the resupply requests. To see the requests in a mobile device, view the Pending Requests list in the Remote Request section of the Device Details Edit page.