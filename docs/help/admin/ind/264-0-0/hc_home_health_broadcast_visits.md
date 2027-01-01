---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f2dd528c81dd18b644e31f01c4fe55e01430778e15b3823c3fd6c9734793875
title: Broadcast Visits with Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_home_health_broadcast_visits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_home_health_broadcast_visits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 412276a8ac70c9ebe1a4928f0b74e6243fd0d056b7c15ae51133c84eb569292f
description: As a scheduler, you can handle the ever-increasing demand for care resources by broadcasting home visits to resources in multiple service regions. Broadcasting helps you save time, enhance operational efficiency, and ensure patients receive timely care. To help you get a broader reach, you can broadcast up to 50 home visits to three service regions at a time.
products:
  - Health
release: "264"
---
# Broadcast Visits with Home Health

As a scheduler, you can handle the ever-increasing demand for care resources by broadcasting home visits to resources in multiple service regions. Broadcasting helps you save time, enhance operational efficiency, and ensure patients receive timely care. To help you get a broader reach, you can broadcast up to 50 home visits to three service regions at a time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d152929e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d152929e63 ">To broadcast visits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d152929e63 ">Manage Home Health</td>

          </tr>
        </tbody>
      </table>

Your home health agency may have some unassigned visits due to a shortage of matching care resources in the service region. Broadcasting helps you to notify resources across multiple regions about such unassigned visits. Home Health identifies care resources with matching skills in the broadcasted service regions and sends a notification to their Field Service Mobile app. Care resources view details of the broadcasted visits and accept them if their schedule permits. If no care resource accepts the visit within the scheduled visit date, the broadcast request expires.

The name of the tab and page where you can broadcast visits depends on how your Salesforce admin configures your org. Contact your Salesforce admin if you need help.

1. In the App Launcher, find and select **Home Health**.
2. Go to the **Service Appointments** tab and open the **Unassigned Visits** list view.
3. Select a maximum of 50 home visits and click **Broadcast**.
    
    You can’t broadcast visits with an invalid start or due date. Also, you can’t broadcast a visit more than once.
4. In the Broadcast Visits window, select a maximum of three service regions.
5. Click **Broadcast**.

You receive a bell notification indicating the broadcast status.

Meanwhile, Home Health identifies matching care resources in the background and notifies them about the visit availability.

#### See Also

- [_Salesforce Help_: Set Up Home Visit Broadcasting](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_visit_broadcast.htm&type=5&language=en_US)