---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7964bb1cdbbe5efbb4739912d4f20cbffa677fa4193b41078be0005895392566
title: ConnectApi.CdpMlPredictSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-cdp-ml-predict-settings.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-ml-predict-settings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8962e02c7e58cebe9d79eef7aecead63325c04270ac10f97c8f6258bd8ec22d3
products:
  - Salesforce Platform
---

# ConnectApi.CdpMlPredictSettings

Prediction settings.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`aggregateFunctions`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<`String`>|List of aggregate functions.|59.0|
|`maxPrescriptions`|Integer|Maximum number of recommendations. The default value is `-1` (unlimited) and the allowed range is `-1` through `200`.|59.0|
|`maxTopFactors`|Integer|Maximum number of top factors. The default value is `0` and the allowed range is `0` through `3`.|59.0|
|`prescriptionImpactPercentage`|Integer|Impact percentage of prescriptions. The default value is `0` and the range of values is `0` through `100`.|59.0|

