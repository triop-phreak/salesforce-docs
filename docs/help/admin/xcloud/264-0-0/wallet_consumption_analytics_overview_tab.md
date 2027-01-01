---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1b8cc3d1138a48d78c441b0081a3ff5783de7fa5a2c5a908862d102866e961c
title: Consumption Analytics Consumption Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_consumption_analytics_overview_tab.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_analytics_overview_tab.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35b2665649607ec97306f3589516fa40ea31c1c4b4a6124facaf376ee3146192
description: The Consumption Analytics dashboard’s Consumption Overview section contains a metric and visualizations that give you a high-level overview of what’s driving consumption. This information includes total credits consumed, daily credits consumed by consumption card, sources and usage types that use the most consumption, as well as a consumption forecast by consumption card.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Consumption Analytics Consumption Overview

The Consumption Analytics dashboard’s Consumption Overview section contains a metric and visualizations that give you a high-level overview of what’s driving consumption. This information includes total credits consumed, daily credits consumed by consumption card, sources and usage types that use the most consumption, as well as a consumption forecast by consumption card.

Each viz description includes a table that indicates the standard consumption tags and calculated fields used to build the visualization. The Consumption Insights Semantic Model (SDM) leverages the fields (standard tags) in the Consumption Insights data model object (DMO). The fields in this DMO are the same as the ones in the TenantEnrichedUsageEvent data lake object (DLO). See [TenantEnrichedUsageEvent Data Lake Object](https://help.salesforce.com/s/articleView?id=xcloud.wallet_teue_reference.htm&release=264.0.0&type=5 "The TenantEnrichedUsageEvent Data Lake Object (DLO) is an enriched version of the TenantBillingUsageEvent DLO, specifically created and optimzed for consumption reporting. In addition to capturing raw usage data, it contains standard consumption tags that provide metadata alongside billing usage to enable further slicing and dicing for more advanced insights. This DLO fuels the data provided in the Digital Wallet out-the-box-reports and dashboards, and enables you to build your own custom reports. And best of all, you can create reports directly from it, and you don’t incur any costs when building a report based on it.") for a description of each standard tag.

The dashboard shows usage for the org that holds the entitlements, as indicated by the Entitlement Org ID filter for each visualization.

## Total Consumption Over Time

The Total Consumption Over Time metric shows a graph of the total number of credits consumed for all consumption cards over a specific time range, by default, Current Year to Date. The metric shows a cumulative total, not per day, so you get a true view of the usage trends over time. The metric includes a set of granular dimensions, so you can leverage Tableau Next features.

You can use the Card Name, Usage Type, and Environment Type filters to narrow the results. We also remove usage types that use the MAX aggregation type, such as Data Storage Allocation and Data Cloud Real-Time Profiles.

To learn more about metrics insights, see Salesforce Help:

- [Explore Metrics and Insights](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_explore_insights.htm&language=en_US&type=5)
- [Metric Insights in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_metrics_insights_about.htm&language=en_US)

## Daily Consumption by Consumption Card

The Daily Consumption by Consumption Card viz provides a vertical bar chart that shows daily number of credits consumed for all consumption cards.

 
| Option | Consumption Tags and Calculated Fields |
| --- | --- |
| Filters | Usage Type Developer Name (all usage types except Data Cloud Storage or Data Cloud Real-time Profile), Entitlement Org ID |
| Marks (group by) | Card Name |
| Columns (x-axis) | Consumption by Date (calculated field) |
| Rows (y-axis) | SUM (Units Consumed) |

## Top Sources with Consumption

The Top Sources with Consumption viz shows the tagged sources or features that consumed the most credits. A source can be, for example, any agent action, prompt, Data Cloud resource, and so on. Source consumption is ranked in descending order.

 
| Option | Consumption Tags and Calculated Fields |
| --- | --- |
| Filters | Resource ID Or Api Name, Entitlement Org ID, Usage Type Developer Name (all usage types except Data Cloud Storage or Data Cloud Real-time Profile) |
| Marks (group by) | Resource ID Or Api Name |
| Columns (x-axis) | SUM (Units Consumed) |
| Rows (y-axis) | Resource ID Or Api Name |

## Top Usage Types with Consumption

The Top Usage Types with Consumption viz shows the usage types that consumed the most credits across consumption cards. Usage type consumption is ranked in descending order

 
| Option | Consumption Tags and Calculated Fields |
| --- | --- |
| Filters | Entitlement Org ID, Usage Type Developer Name (all usage types except Data Cloud Storage or Data Cloud Real-time Profile) |
| Marks (group by) | Usage Type Developer Name |
| Columns (x-axis) | SUM (Units Consumed) |
| Rows (y-axis) | Usage Type Developer Name |

## Consumption Forecast

The Digital Wallet Consumption Forecast viz shows a forecasted trend for consumption by month for each consumption card. You can see forward-looking consumption data so you can plan and budget your Salesforce products’ credit spend, for example, for Data 360 credits and Agentforce Flex Credits. The forecast period extends 3 months into the future.

If a forecast report indicates “we couldn’t display this content," it’s likely due to insufficient historical data. Generally, you need at least 3 data points in the time series to estimate a trend.

 
| Option | Consumption Tags and Calculated Fields |
| --- | --- |
| Filters | Usage Type Developer Name (all usage types except Data Cloud Storage or Data Cloud Real-time Profile), Entitlement Org ID |
| Marks (group by) | Card Name |
| Analytics | SUM (Units Consumed) |
| Columns (x-axis) | MONTH (Consumption by Date) |
| Rows (y-axis) | SUM (Units Consumed) |

This forecast was configured to use the Holt-Winters model with a forecast period of 3 months.

![The Forecast dialog that shows the details for this visualization: Holt-Winters model, 3 months of Forecast Periods, and 95% for Prediction Interval.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-consumption-forecast.png)

#### See Also

- [_Salesforce Help_: Forecasting with Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz_forecasting_about.htm&language=en_US)