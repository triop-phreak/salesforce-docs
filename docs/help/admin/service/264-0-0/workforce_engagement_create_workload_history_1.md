---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6d0c606222d62b4ec8b6a2d282da8cec5d6fc124857d906c78adf8e52b44a16
title: Create a Workload History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/workforce_engagement_create_workload_history_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.workforce_engagement_create_workload_history_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 525691e1cf20d90fe7e3210672bbf4dd18f98cc63f5f7aabdd776039999dab75
description: A workload history aggregates historical data from an Omni-Channel workflow. Workload data is aggregated at the hourly level and can be viewed at hourly, daily, weekly, or monthly intervals.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Create a Workload History

A workload history aggregates historical data from an Omni-Channel workflow. Workload data is aggregated at the hourly level and can be viewed at hourly, daily, weekly, or monthly intervals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.workforce_engagement_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the Salesforce user interfaces, editions, and add-ons that support Workforce Management and Quality Management">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d101156e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101156e60 ">To view, create, and adjust a workload:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101156e60 ">Workforce Engagement Analyst AND Workforce Engagement Planner</td>

          </tr>
        </tbody>
      </table>

A workload aggregates historical omni-channel data. Workload data is aggregated at the hourly level and can be viewed at hourly, daily, weekly, or monthly intervals.

**For Omni-Channel queue-based routing workflows:**

1. From the App Launcher, open **Workloads**, and then click **New**.
2. Choose whether to route the workload using queues or skill groups, and then select one or more queues or skill groups.
    
    A workload can use only one routing method. If you switch from one routing method to the other, your existing selection is cleared. When you select queues, the list shows the service channel, member count, and throughput for the past 30 days for each queue.
    
    If you plan to use Moirai (Beta) as your forecasting model, select no more than 10 queues. Moirai supports up to 3 months of historical data and up to 4 weeks of forecast data.
3. Enter a workload name and description. Select a date range, **Aggregation Date & Time**, **Service Channel**, and **Service Territory**. Then click **Next**.
    
    Aggregation Date & Time determines which Agent Work date and time field is used to aggregate workload data. Service Channel is a dimension used to group workload data. Service Territory determines the time zone used for workload data and related forecasts.
4. Select whether to use all historical data or filter historical data, and then click Next. If you filter the historical data, define the filter conditions to include in the workload.
5. Save your changes.

After the workload is created, data aggregation begins automatically. To monitor processing and view aggregated workload data after aggregation is complete, open the workload.

- **[Adjust Your Workload Data](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_workload_history_adjust.htm&release=264.0.0&type=5)**  
    Want to clean up your workload to produce a more accurate intelligent forecast? Change, replace, or remove workload data with an adjustment.
- **[Export Workload Data](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_workload_history_export.htm&release=264.0.0&type=5)**  
    Export workload data as a CSV file.