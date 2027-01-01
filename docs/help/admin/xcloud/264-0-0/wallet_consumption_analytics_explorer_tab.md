---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df92057873bcafec4a65596ad36fefc8cd6c8337920ab0b741a29b848b2e40a4
title: Consumption Analytics Consumption Explorer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_consumption_analytics_explorer_tab.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_analytics_explorer_tab.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8870debfdbb186ec4d9c770a3da008a4b4b7731d628a2836a25c2678f7ee58b5
description: The Consumption Analytics dashboard’s Consumption Explorer section contains visualizations that drill down deeper to show consumption based on a specific dimension, such as agent, agent action, or Data 360 source.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Consumption Analytics Consumption Explorer

The Consumption Analytics dashboard’s Consumption Explorer section contains visualizations that drill down deeper to show consumption based on a specific dimension, such as agent, agent action, or Data 360 source.

Each viz description includes a table that indicates the standard consumption tags and calculated fields used to build the visualization. The Consumption Insights Semantic Model (SDM) leverages the fields (standard tags) in the Consumption Insights data model object (DMO). The fields in this DMO are the same as the ones in the TenantEnrichedUsageEvent DLO. See [TenantEnrichedUsageEvent Data Lake Object](https://help.salesforce.com/s/articleView?id=xcloud.wallet_teue_reference.htm&release=264.0.0&type=5 "The TenantEnrichedUsageEvent Data Lake Object (DLO) is an enriched version of the TenantBillingUsageEvent DLO, specifically created and optimzed for consumption reporting. In addition to capturing raw usage data, it contains standard consumption tags that provide metadata alongside billing usage to enable further slicing and dicing for more advanced insights. This DLO fuels the data provided in the Digital Wallet out-the-box-reports and dashboards, and enables you to build your own custom reports. And best of all, you can create reports directly from it, and you don’t incur any costs when building a report based on it.") for a description of each standard tag.

## Consumption by Data Cloud Source

The Consumption by Data Cloud Source viz shows total consumption for Data Cloud source per usage type.

 
| Option | Consumption Tags and Calculated Fields |
| --- | --- |
| Filters | Entitlement Org ID, Card Definition Developer Name (Data Services Credits and Segmentation and Activations only) |
| Marks (group by) | Resource ID Or Api Name |
| Columns (x-axis) | Usage Type Developer Name |
| Rows (y-axis) | SUM (Units Consumed) |

## Consumption by Feature

The Consumption by Feature viz shows total consumption per feature.

 
| Option | Consumption Tags and Calculated Fields |
| --- | --- |
| Filters | Feature Developer Name |
| Marks (group by) | Card Name |
| Columns (x-axis) | SUM (Units Consumed) |
| Rows (y-axis) | Feature Developer Name |

## Flex Credits Consumption by Agent

The Flex Credits Consumption by Agent viz show total consumption by agent, and from which consumption card the usage was deducted.

 
| Option | Consumption Tags and Calculated Fields |
| --- | --- |
| Filters | Root Resource Type (BotDefinition), Entitlement Org ID |
| Columns (x-axis) | SUM (Units Consumed) |
| Rows (y-axis) | Root Resource Id or Api Name |

## Flex Credits Consumption by Agent Action

The Flex Credits Consumption by Agent Action viz shows total consumption by agent action.

 
| Option | Consumption Tags and Calculated Fields |
| --- | --- |
| Filters | Resource Type (GenAiFunctionDefinition), Entitlement Org ID |
| Columns (x-axis) | SUM (Units Consumed) |
| Rows (y-axis) | Resource Id or Api Name |

## Consumption Forecast by Agent

The Consumption Forecast by Agent viz show the forecasted trend for consumption per agent per month. The forecast period extends 3 months into the future.

If a forecast report indicates “we couldn’t display this content," it’s likely due to insufficient historical data. Generally, you need at least 3 data points in the time series to estimate a trend.

 
| Option | Consumption Tags and Calculated Fields |
| --- | --- |
| Filters | Root Resource Type, Entitlement Org ID |
| Marks (group by) | Root Resource Id or Api Name |
| Analytics | SUM (Units Consumed) |
| Columns (x-axis) | MONTH (Consumption by Date) |
| Rows (y-axis) | SUM (Units Consumed) |

To see how a forecast is configured in Tableau Next, see “Comsumption Forecast” in Salesforce Help: [Consumption Analytics Consumption Overview](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_analytics_overview_tab.htm&release=264.0.0&type=5 "The Consumption Analytics dashboard’s Consumption Overview section contains a metric and visualizations that give you a high-level overview of what’s driving consumption. This information includes total credits consumed, daily credits consumed by consumption card, sources and usage types that use the most consumption, as well as a consumption forecast by consumption card.").

#### See Also

- [_Salesforce Help_: Forecasting with Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz_forecasting_about.htm&language=en_US)