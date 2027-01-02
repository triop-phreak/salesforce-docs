---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fac63044f07c23131bbae9ac7b77d03ae4527c1f217c2347b99a5ee40870df32
title: ConnectApi.CdpMlBasePredictInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-cdp-ml-predict-input-base-representatio.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cdp-ml-predict-input-base-representatio.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a0c5e3c415137bc766e27b6a1bda3257d28a81791bb2facc85ec6fc3ef80778
products:
  - Salesforce Platform
---

# ConnectApi.CdpMlBasePredictInput

Base input representation for a prediction request.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`model`|[`ConnectApi.CdpAssetReferenceInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cdp-asset-reference.md)|A reference to the model to use to generate the prediction.|Required|59.0|
|`settings`|[`ConnectApi.CdpMlPredictSettingsInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cdp-ml-predict-settings.md)|The model configuration settings to use to generate the prediction.|Optional|59.0|
|`type`|[` CdpMlPredictTypeEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicdpmlpredicttypeenum)|Type of input data for the prediction. <ul><li>`RawData`-Raw data.</li><li>`RecordOverrides`-Record IDs with user-provided overrides.</li><li>`Records`-Record IDs.</li></ul>|Required|59.0|

**See Also**  


-   [predict(predict)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpmachinelearning-static-methods.md#predictpredict)

