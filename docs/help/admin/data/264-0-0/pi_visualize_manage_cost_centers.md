---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76e7678af5bf395428cfabf94e97723e27281a2209cec4c70358d08de15e762f
title: Manage Cost Centers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_visualize_manage_cost_centers.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_visualize_manage_cost_centers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62d703037208bff3b0fe3301d9f8489265e0bf462cef87dd344029c9e80d2d0f
description: Assign an hourly cost to each role so that Apromore can show the cost of activities on the process map.
products:
  - Data 360
release: "264"
---
# Manage Cost Centers

Assign an hourly cost to each role so that Apromore can show the cost of activities on the process map.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d15677e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15677e58 ">To manage cost centers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15677e58 ">Edit cost centers</td>

          </tr>
        </tbody>
      </table>

The event log includes a roles column. Add the column when you upload the log. Without it, cost center functionality isn't available.

A cost center assigns an hourly rate to each role in the event log. After you set the rates, the Cost overlay shows the calculated cost for each activity and transition.

1. In the Process discoverer toolbar, click **Manage cost centers**.
    
    The cost center management window opens, showing the roles in the event log.
2. From the **Currency** dropdown list, select a currency.
3. For each role, enter a cost per hour and assign a calendar.
    
    To assign a calendar, click the **Calendar** icon next to the role, and then select an existing calendar or click **Add new calendar**. See [Manage Calendars](https://help.salesforce.com/s/articleView?id=data.pi_visualize_manage_calendars.htm&release=264.0.0&type=5 "Define the working hours and holidays that Apromore uses to calculate duration, waiting time, and simulation results.").
4. Click **Apply**.
    
    The Cost overlay becomes available.
5. View costs on the process map.
    
    In the **Overlay** section, select **Cost**. To see cost by resource, set the **Perspective** to **Resource**.