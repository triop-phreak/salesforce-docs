---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e35762236913d3d8efa081671cc749ceca020461eddf39342f7a520faa8ff52f
title: ConnectApi.BusObjInsightsOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-bus-obj-insights-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-bus-obj-insights-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31ff489aa708531f3d2f58c7f927d2650660c071dd05a4eea250a4bacff733bc
products:
  - Salesforce Platform
---

# ConnectApi.BusObjInsightsOutputRepresentation

Insights related to a business objective, or goal.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`currencyIsoCode`|String|The three-letter ISO currency code associated with the KPI values. For example, 'USD' for US dollars or 'EUR' for euros.|62.0|
|`current`|Double|The current value of the KPI metric. This represents the most recent measurement or calculation of the business objective's key performance indicator.|59.0|
|`insights`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​InsightsOutput​Representation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-insights-output.md)>|A collection of insights related to the business objective.|62.0|
|`kpiDashboardUrl`|String|The URL to the dashboard where the KPI details and visualizations can be viewed.|62.0|
|`kpiSummaryText`|String|A human-readable summary of the KPI's performance, including the change from the previous value.|62.0|
|`last`|Double|The previous value of the KPI metric, used for comparison with the current value to track progress or changes over time.|59.0|
|`period`|String|The time period between the current and last values, such as 'Daily', 'Weekly', 'Monthly', or 'Quarterly'. This indicates the frequency of KPI measurements.|59.0|
|`targetCompletionDate`|Datetime|Target date for completion of the goal.|62.0|
|`targetValue`|Double|Target value for the goal.|62.0|
|`unit`|[`ConnectApi.​ConnectInsight​UnitEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiconnectinsightunitenum)|Unit for an insight. Values are:<ul><li>`Count`</li><li>`Currency`</li><li>`Dollar`</li><li>`Number`</li><li>`Percent`</li></ul>|59.0|

