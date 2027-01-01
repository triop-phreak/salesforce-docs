---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7b232efb5ab0e894ab8ff23a7fd99cec4ff4388b916767fd3696ea217312b3f
title: Create an Intelligent Forecast
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/workforce_engagement_create_intelligent_forecast.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.workforce_engagement_create_intelligent_forecast.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8903aae8a3870d3024434fcb10410fb78c79037a98a3b74b654e8e33c656894
description: You created a workload to aggregate historical work volume trends. Use that workload to create an intelligent forecast that predicts future work volume based on historical trends. As actual workload data becomes available, you can compare it with forecasted data in the dashboard.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Create an Intelligent Forecast

You created a workload to aggregate historical work volume trends. Use that workload to create an intelligent forecast that predicts future work volume based on historical trends. As actual workload data becomes available, you can compare it with forecasted data in the dashboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.workforce_engagement_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the Salesforce user interfaces, editions, and add-ons that support Workforce Management and Quality Management">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d134226e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d134226e60 ">To view, create, edit, and delete workload histories, intelligent forecasts, and capacity plans:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d134226e60 ">Workforce Engagement Analyst AND Workforce Engagement Planner</td>

          </tr>
        </tbody>
      </table>

Intelligent forecasts support the Holt-Winters and Moirai (Beta) forecasting models. You can create forecasts and capacity plans for up to 12 weeks. To create a forecast, the selected workload must reference an active service territory.

1. From the App Launcher, open **Intelligent Forecasts**.
2. Click **New**.
3. Enter a forecast name and description.
4. Select the **Workload Record**, **Forecasting Model**, and **Interval** for the forecast. The interval defaults to 15 minutes.
5. Select a **Historical Period Date Range**. If you select Moirai (Beta), you can use up to 3 months of historical data. For accurate forecasts, use a historical date range that’s at least three times the forecast period.
6. Select a **Forecast Period Date Range**. The forecast can start only in the current week or a later week to ensure that there’s no missing data between the historical and forecast periods. Holt-Winters supports up to 12 weeks of forecast data; Moirai (Beta) supports up to 4 weeks.
7. Click **Finish**.
8. To monitor forecast processing, check the Status column in the Intelligent Forecasts list view. After the forecast completes, you can view the Data Graph View and Data Detail View, export the data, or create a capacity plan from the forecast record page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note

To use Moirai (Beta), complete the required Data Cloud setup before creating the forecast. For more information, see [Admin Checklist for Workload and Forecast Setup](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_configure_intelligent_forecasts_1.htm&type=5&language=en_US).

Only one Moirai (Beta) forecast can be created at a time across all workloads in your org. You can't start another Moirai forecast while a Moirai forecast is in progress.

If the selected historical date range extends beyond the workload's available data, the workload is updated automatically before the forecast is created. After the workload update is complete, forecast processing starts automatically.

- **[Adjust Your Intelligent Forecast Data](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_adjust_intelligent_forecast.htm&release=264.0.0&type=5)**  
    Need to account for a future promotion or upcoming event that could increase workload? You can add adjustments to your forecast to reflect changes that aren’t captured in your historical data. You can also use adjustments to remove certain data from your forecast.
- **[Export an Intelligent Forecast](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_export_intelligent_forecast.htm&release=264.0.0&type=5)**  
    Export your intelligent forecast as a CSV file.

#### See Also

- [Admin Checklist for Workload and Forecast Setup](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_configure_intelligent_forecasts_1.htm&release=264.0.0&type=5 "Format your data to ensure that your team can create workload and intelligent forecasts.")