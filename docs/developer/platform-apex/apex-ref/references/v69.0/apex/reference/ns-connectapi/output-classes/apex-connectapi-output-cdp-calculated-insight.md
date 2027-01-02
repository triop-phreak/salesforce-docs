---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ed355524efcad7dac60a25469db4bed7a1ce7a3943522badf5ecdc02026192d
title: ConnectApi.CdpCalculatedInsightOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-cdp-calculated-insight.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-calculated-insight.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf8fac94ce01c586d0c850f1de2bc98bc16b865d1143c1ec409507c5c9605775
products:
  - Salesforce Platform
---

# ConnectApi.CdpCalculatedInsightOutput

Calculated insight.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`apiName`|String|API name of the calculated insight.|57.0|
|`calculatedInsight​Status`|String|Status of the calculated insight.|57.0|
|`creationType`|String|Creation type of the calculated insight.|57.0|
|`dataSpace`|String|Data space of the calculated insight.|57.0|
|`definitionStatus`|String|Definition status of the calculated insight.|57.0|
|`definitionType`|String|Definition type of the calculated insight.|57.0|
|`description`|String|Description of the calculated insight.|57.0|
|`dimensions`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​CdpCalculated​InsightDimension`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-calculated-insight-dimension.md)>|Dimensions of the calculated insight.|57.0|
|`displayName`|String|Display name of the calculated insight.|57.0|
|`expression`|String|Expression of the calculated insight.|57.0|
|`isEnabled`|Boolean|Specifies whether the calculated insight is enabled (`true`) or not (`false`).|57.0|
|`lastCalcInsight​StatusDateTime`|String|Last calculated insight status date and time.|57.0|
|`lastCalcInsight​StatusErrorCode`|String|Last calculated insight status error code.|57.0|
|`lastRunDateTime`|String|Last run date and time of the calculated insight.|57.0|
|`lastRunStatus`|String|Last run status of the calculated insight.|57.0|
|`lastRunStatus​DateTime`|String|Last run status date and time of the calculated insight.|57.0|
|`lastRunStatus​ErrorCode`|String|Last run status error code of the calculated insight.|57.0|
|`measures`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​CdpCalculated​InsightMeasure`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-calculated-insight-measure.md)>|Measures of the calculated insight.|57.0|

**See Also**  


-   [ConnectApi.CdpCalculatedInsightPageData](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-cdp-calculated-insight-collection-data.md)

