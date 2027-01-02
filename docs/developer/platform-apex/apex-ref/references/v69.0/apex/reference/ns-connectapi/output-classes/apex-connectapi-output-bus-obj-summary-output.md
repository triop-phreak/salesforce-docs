---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a0604d62bfcb01050212af66f68e689fea77d44fb091aa14c5594ef824960ba5
title: ConnectApi.BusObjSummaryOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-bus-obj-summary-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-bus-obj-summary-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5098f278e38403113893b52151d9f30194b51edf5ac0fb744fbba7d5c05378ff
products:
  - Salesforce Platform
---

# ConnectApi.BusObjSummaryOutputRepresentation

Summary of a business objective, or goal.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`description`|String|Description of the business objective.|59.0|
|`id`|String|ID of the business objective.|59.0|
|`insightSummary`|[`ConnectApi.​BusObjInsights​OutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-bus-obj-insights-output.md)|Summary of insights related to the business objective.|59.0|
|`kpi`|String|Key performance indicator associated with the business objective.|61.0|
|`labelName`|String|Display name of the business objective.|59.0|
|`recommendationSummary`|[`ConnectApi.​BusObjRecommendations​OutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-bus-obj-recommendations-output.md)|Summary of recommended actions for the business objective.|59.0|

