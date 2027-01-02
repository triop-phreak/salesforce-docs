---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 648eb1a20a2115bf5db381cc8d5b0ca7efabfa0c8333f518b1e88386b20c6436
title: ConnectApi.CdpMlAggregatePrediction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-cdp-ml-aggregate-prediction.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-ml-aggregate-prediction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f874f81230c7cb6683b106dbd78d1f9fca7acca23f502fd6f440f14375e564a
products:
  - Salesforce Platform
---

# ConnectApi.CdpMlAggregatePrediction

Represents a CDP machine-learning aggregate prediction.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`factors`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.CdpMlAggregatePredictCondition`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-ml-aggregate-predict-condition.md)>|Top factors associated with this aggregate prediction.|59.0|
|`prescriptions`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.CdpMlAggregatePredictCondition`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-ml-aggregate-predict-condition.md)>|Prescriptions associated with this aggregate prediction.|59.0|
|`status`|[` CdpMlPredictAggregateFunctionStatusEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicdpmlpredictaggregatefunctionstatusenum)|Status of the prediction aggregate function. <ul><li>`Error`</li><li>`Success`</li></ul>|59.0|
|`type`|[` CdpMlPredictAggregateFunctionTypeEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicdpmlpredictaggregatefunctiontypeenum)|Type of the prediction aggregate function. <ul><li>`Average`</li><li>`Median`</li><li>`Sum`</li></ul>|59.0|
|`value`|Double|Value of the aggregate prediction.|59.0|

