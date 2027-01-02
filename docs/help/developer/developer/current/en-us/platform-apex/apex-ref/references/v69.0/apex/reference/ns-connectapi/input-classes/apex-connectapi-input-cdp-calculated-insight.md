---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17af50d55da538efea828708a63baefb185ba78df5568ca36982255514fd2172
title: ConnectApi.CdpCalculatedInsightInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-cdp-calculated-insight.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cdp-calculated-insight.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b9cd8bc3c1bc573ef4165f3f0146ccbcceb57d3919b781ebca60b448dc49dd3d
products:
  - Salesforce Platform
---

# ConnectApi.CdpCalculatedInsightInput

Input representation for a calculated insight.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`apiName`|String|API name of the calculated insight with suffix \_\_cio.|Required for creating a calculated insight<br/>Optional for updating a calculated insight|57.0|
|`createdFrom​Package`|Boolean|Specifies whether the calculated insight was created from an installed package (`true`) or not (`false`).|Optional|57.0|
|`dataSpaceName`|String|Name of the data space.|Optional|57.0|
|`definitionType`|[`ConnectApi.​CalculatedInsight​DefinitionTypeEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicalculatedinsightdefinitiontypeenum)|Definition type of the calculated insight. Values are:<ul><li>`CALCULATED_METRIC`</li><li>`CALCULATED_METRIC`</li><li>`CALCULATED_METRIC`</li></ul>|Required for creating a calculated insight<br/>Optional for updating a calculated insight|57.0|
|`description`|String|Calculated insight description.|Optional|57.0|
|`displayName`|String|Calculated insight display name.|Required for creating a calculated insight<br/>Optional for updating a calculated insight|57.0|
|`draft`|Boolean|Specifies whether to save the calculated insight as draft (`true`) or not (`false`).|Optional|57.0|
|`expression`|String|Calculated insight ANSI SQL expression.|Required for creating a calculated insight<br/>Optional for updating a calculated insight|57.0|
|`packagedCalculated​InsightApiName`|String|API name of the packaged calculated insight.|Optional|57.0|

