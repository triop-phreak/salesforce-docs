---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef85459e0d7cc1cbb484680c52349e1668dcbf79e9a028b9b15392848acbfaac
title: ConnectApi.CdpMlPredictResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-cdp-ml-predict-result.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-ml-predict-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a244dec53a7536bab8b7fed55922307ea46ef90fe9e59ec8c55fe5b35d761641
products:
  - Salesforce Platform
---

# ConnectApi.CdpMlPredictResult

Represents a CDP machine-learning prediction result.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`aggregatePredictions`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.CdpMlAggregatePrediction`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-ml-aggregate-prediction.md)>|List of aggregate results.|59.0|
|`model`|[`ConnectApi.CdpAssetReference`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-asset-reference.md)|Model asset reference used as part of the prediction request.|59.0|
|`predictionType`|[` CdpMlModelPredictionTypeEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicdpmlmodelpredictiontypeenum)|Type of the model prediction. <ul><li>`BinaryClassification`-Binary classification.</li><li>`Generic`-Generic/unknown.</li><li>`MulticlassClassification`-Multiclass classification.</li><li>`Regression`-Regression.</li></ul>|59.0|
|`predictions`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.CdpMlPredictionBase`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-ml-prediction-base.md)>|A list of prediction results.|59.0|
|`settings`|[`ConnectApi.CdpMlPredictSettings`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-ml-predict-settings.md)|Settings used for the prediction.|59.0|

**See Also**  


-   [predict(predict)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpmachinelearning-static-methods.md#predictpredict)

