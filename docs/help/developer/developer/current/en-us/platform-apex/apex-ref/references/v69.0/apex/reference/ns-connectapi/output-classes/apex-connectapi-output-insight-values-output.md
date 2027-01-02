---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1ab2fd9918b8ee71e16edbd138882e6a1340641d3e5699b4c11cb92e17773ab
title: ConnectApi.InsightValuesOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-insight-values-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-insight-values-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4bf0212f4daef8c3172377a2f072ac013d17df62ae3c57e7f5df055c127b502d
products:
  - Salesforce Platform
---

# ConnectApi.InsightValuesOutputRepresentation

Insight value details for a business objective, or goal.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`contextId`|String|Salesforce record ID of the record that the insight is based on.|62.0|
|`name`|String|Name of the Salesforce record that the insight is based on.|62.0|
|`previousValue`|Double|Value of the insight for the previous timeframe based on the key performance indicator.|62.0|
|`value`|Double|Value of the insight for the current timeframe based on the key performance indicator.|62.0|

