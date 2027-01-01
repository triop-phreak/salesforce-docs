---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 998f820c0386b54ad8aa71f648bbffaba129f8d0ab6813db08b43e934f86e1d5
title: Create a Workload History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fwm_create_workload_history_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fwm_create_workload_history_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7cf805fcf96b85bad6878d2ce6bc4b828c7b5a4a8d01b0f2b4f97d0f51087041
description: Workload data is aggregated at the hourly level and can be viewed at hourly, daily, weekly, or monthly intervals.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Create a Workload History

Workload data is aggregated at the hourly level and can be viewed at hourly, daily, weekly, or monthly intervals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.fwm_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the Salesforce user interfaces, editions, and add-ons that support Frontline Workforce Management.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1447e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1447e58 ">To view, create, and adjust a workload:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1447e58 ">Workforce Management Analyst AND Workforce Management Planner</td>

          </tr>
        </tbody>
      </table>

Workload data is aggregated at the hourly level and can be viewed at hourly, daily, weekly, or monthly intervals.

1. From the App Launcher, open **Workloads**, and then click **New**.
2. Enter a workload name and description. Select a date range, **Aggregation Date & Time**, and **Service Territory**. Then click **Next**.
    
    Aggregation Date & Time determines which worker Work date and time field is used to aggregate workload data. Service Territory determines the time zone used for workload data and related forecasts.
3. Select whether to use all historical data or filter historical data, and then click Next. If you filter the historical data, define the filter conditions to include in the workload.
4. Save your changes.

After the workload is created, data aggregation begins automatically. To monitor processing and view aggregated workload data after aggregation is complete, open the workload.

- **[Adjust Your Workload Data](https://help.salesforce.com/s/articleView?id=service.fwm_workload_history_adjust.htm&release=264.0.0&type=5)**  
    Want to clean up your workload to produce a more accurate intelligent forecast? Change, replace, or remove workload data with an adjustment.
- **[Export Workload Data](https://help.salesforce.com/s/articleView?id=service.fwm_workload_history_export.htm&release=264.0.0&type=5)**  
    Export workload data as a CSV file.