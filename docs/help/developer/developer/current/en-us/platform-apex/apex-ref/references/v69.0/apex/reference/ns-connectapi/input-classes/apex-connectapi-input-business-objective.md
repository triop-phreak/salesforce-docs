---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b6473e3bd4b4cb9c428b25115101d96621c8a5503a366b77875bd742b19341f
title: ConnectApi.BusinessObjectivesInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-business-objective.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-business-objective.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d38ca7c829d4e3e0119be810b01b7d4e974d73e5cf6dc65ac199e2b848638d79
products:
  - Salesforce Platform
---

# ConnectApi.BusinessObjectivesInputRepresentation

A business objective, or goal, and insights associated with it.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`businessObjectiveId`|String|ID of the business objective.|Required|62.0|
|`insightSummary`|[`ConnectApi.BusObjInsights​InputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-bus-obj-insights.md)|A summary of insights about the business objective.|Optional|62.0|

