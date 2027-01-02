---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9fa2c34bbe44d7fa72c7e6275c530d9b197b357679738682045c577dbe2232fd
title: ConnectApi.InsightsOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-insights-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-insights-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ed4a38dc939f04b09d798941d590c92e88eaf64ee6c720dfd59c74816f7e078
products:
  - Salesforce Platform
---

# ConnectApi.InsightsOutputRepresentation

Insight details for a business objective, or goal.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`dashboardUrl`|String|URL to the dashboard where the insight can be viewed.|62.0|
|`insightSummaryText`|String|A localized, human-readable summary of the insight value's performance, including the change from the previous value.|62.0|
|`name`|String|Name of the insight.|62.0|
|`values`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​InsightsValues​OutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-insight-values-output.md)>|List of insight categories.|62.0|

