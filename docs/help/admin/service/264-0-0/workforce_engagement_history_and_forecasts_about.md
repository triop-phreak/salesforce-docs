---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2bf4616e7d9489041e852fe40e9af71e271b04341b289ce62f278d833dcc9dc
title: Workload Histories and Intelligent Forecasts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/workforce_engagement_history_and_forecasts_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.workforce_engagement_history_and_forecasts_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21233e1905b6c1dd1c102e2740964cf00abfcc2f7fa335446bd87c866289b3ee
description: A workload history aggregates all or some of your historical workload volume data. Use a workload history as the foundation for building an intelligent forecast, which predicts future work volume based on your historical trends.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Workload Histories and Intelligent Forecasts

A workload history aggregates all or some of your historical workload volume data. Use a workload history as the foundation for building an intelligent forecast, which predicts future work volume based on your historical trends.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.workforce_engagement_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the Salesforce user interfaces, editions, and add-ons that support Workforce Management and Quality Management">View supported editions</a>.</td></tr></tbody></table>

## Understand Your Workloads

You can visualize and identify trends in your historical workload volumes by using workload histories. When you create an intelligent forecast from a workload history, Workforce Management predicts future volume.

Workloads can use queues or skill groups as the routing dimension. When you create a workload history, you select the queues or skill groups to analyze. The dashboard shows data for your selected queues or skill groups.

To identify trends such as seasonal demands, you can filter the dashboard by date ranges, time intervals, and other criteria.

## Forecasting Models

When you set up Workforce Management, choose a forecasting model based on your forecasting needs. Holt-Winters is a statistical forecasting model that uses historical patterns to generate forecasts. Moirai (Beta) is an AI-based time series model that generally produces more accurate forecasts. For more information, see [Moirai: A Time Series Foundation Model for Universal Forecasting](https://www.salesforce.com/blog/moirai/)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note

Moirai (Beta) requires Data Cloud. Running a Moirai forecast consumes additional Data Cloud credits. Moirai uses the default DataSpace in Data Cloud, and you can't configure it to use a different DataSpace.

For information about setting up Moirai, see [Admin Checklist for Workload and Forecast Setup](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_configure_intelligent_forecasts_1.htm&type=5&language=en_US).

- **[Admin Checklist for Workload and Forecast Setup](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_configure_intelligent_forecasts_1.htm&release=264.0.0&type=5)**  
    Format your data to ensure that your team can create workload and intelligent forecasts.
- **[Workload and Intelligent Forecast Glossary](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_history_and_forecast_glossary.htm&release=264.0.0&type=5)**  
    To better understand the data used in workloads and intelligent forecasts, refer to this glossary as you complete setup and review forecast results.
- **[Create a Workload History](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_create_workload_history_1.htm&release=264.0.0&type=5)**  
    A workload history aggregates historical data from an Omni-Channel workflow. Workload data is aggregated at the hourly level and can be viewed at hourly, daily, weekly, or monthly intervals.
- **[Create an Intelligent Forecast](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_create_intelligent_forecast.htm&release=264.0.0&type=5)**  
    You created a workload to aggregate historical work volume trends. Use that workload to create an intelligent forecast that predicts future work volume based on historical trends. As actual workload data becomes available, you can compare it with forecasted data in the dashboard.