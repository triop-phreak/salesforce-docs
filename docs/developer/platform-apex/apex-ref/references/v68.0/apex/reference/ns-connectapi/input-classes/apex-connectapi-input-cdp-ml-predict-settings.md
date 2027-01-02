---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0528b787d6cd1b742cc3b9cbd3665df5d3e0ce5b4bfb4cd6156dc09021e3f741
title: ConnectApi.CdpMlPredictSettingsInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-cdp-ml-predict-settings.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cdp-ml-predict-settings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d7460c3bb671ce49c31e05a669a69c516585ad1265c14179578046eb63b9f16b
products:
  - Salesforce Platform
---

# ConnectApi.CdpMlPredictSettingsInput

Input representation for the model settings used to generate a prediction.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`aggregateFunctions`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<`String`>|List of aggregate functions for the prediction.|Optional|59.0|
|`maxPrescriptions`|Integer|Maximum number of recommendations. The default value is `-1` (unlimited) and the allowed range is `-1` through `200`.|Optional|59.0|
|`maxTopFactors`|Integer|Maximum number of top factors. The default value is `0` and the allowed range is `0` through `3`.|Optional|59.0|
|`prescriptionImpactPercentage`|Integer|The minimum impact percentage of the prescriptions to return. Only prescriptions whose impact percentage is greater than or equal to the specified percentage are returned. The default value is `0` and the allowed range is `0` through `100`.|Optional|59.0|

