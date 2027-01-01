---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 932f495f8d92cd0d42d12433234b140cb8674faf93ddf5bc465507a1ae39aa92
title: Manage Calendars
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_visualize_manage_calendars.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_visualize_manage_calendars.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b79f80d5f89b09d0b36c5d0befbcd58215019bd3477251ab731b6afd6a2d5eb
description: Define the working hours and holidays that Apromore uses to calculate duration, waiting time, and simulation results.
products:
  - Data 360
release: "264"
---
# Manage Calendars

Define the working hours and holidays that Apromore uses to calculate duration, waiting time, and simulation results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d32266e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32266e58 ">To manage calendars:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32266e58 ">Edit calendars</td>

          </tr>
        </tbody>
      </table>

A calendar controls how Apromore calculates time-based metrics. By excluding nonworking hours and holidays, a calendar makes activity durations, waiting times, and case durations reflect real business hours. Simulations use calendars the same way.

1. Open the calendar management window.
    
    In the Apromore Portal, right-click the event log and select **Calendar**. Or, in the Process discoverer toolbar, click **Manage calendars**.
2. Click **Add new calendar** and enter a name.
3. Set the working hours.
    
    Select a preset—**9 AM-5 PM 5 Business Days**, **24hr 5 Business Days**, or **24hr 7 Days**—or drag across the time grid to set hours for each day.
4. Select the time zone.
5. To exclude public holidays, click **Add public holidays**, specify the year, country, and state, and then click **Create**.
6. To exclude a custom holiday, click **Add holiday**, enter the date and description, and then click **Create**.
7. To exclude nonworking hours from waiting time, select **Apply calendar to waiting times**.
8. Click **Apply** to save the calendar. Select it in the list, and then click **Apply calendar**.
    
    Duration and waiting time statistics update to reflect the work schedule.

![Edit or Delete a Calendar](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_example.png)

Edit or Delete a Calendar

Open the calendar management window, select a calendar in the list, and then click the edit, rename, or delete icon next to it.

To assign a calendar to a role and set hourly costs, manage cost centers. See [Manage Cost Centers](https://help.salesforce.com/s/articleView?id=data.pi_visualize_manage_cost_centers.htm&release=264.0.0&type=5 "Assign an hourly cost to each role so that Apromore can show the cost of activities on the process map.").