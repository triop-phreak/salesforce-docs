---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad5844d7ec03e14169c59e5d3cc0c4ddd6378dbb0a69fa2fb99df1d8318fd841
title: Save Survey Answers Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_save_survey_answers_output.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_save_survey_answers_output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: efd94ba715a66510a2bb46d9ca1f8a641e35e23d174199ccbc048e80a9d722a7
products:
  - Consumer Goods
---
# Save Survey Answers Output

Output representation of the save survey answers operation.

## JSON Example

```
{
  "success": true,
  "storeCheckSavedCount": 1,
  "storeCheckRvkCount": 1,
  "productSurveySavedCount": 1,
  "productSurveyRvkCount": 1,
  "deletedProductCount": 0,
  "errors": [],
  "responseStatus": "SUCCESS"
}
```

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`success`|Boolean|Indicates whether the save operation succeeded. The value is true when no fatal errors occurred during the save operation.|68.0|
|`storeCheckSavedCount`|Integer|Indicates the number of AssessmentTask records created for store check.|68.0|
|`storeCheckRvkCount`|Integer|Indicates the number of RetailVisitKpi records upserted for store check.|68.0|
|`productSurveySavedCount`|Integer|Indicates the number of AssessmentTask records created for product survey.|68.0|
|`productSurveyRvkCount`|Integer|Indicates the number of RetailVisitKpi records upserted for product survey.|68.0|
|`deletedProductCount`|Integer|Indicates the number of RetailVisitKpi records deleted for deleteProductIds.|68.0|
|`errors`|[Save Error Output](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_save_error_output.md)[]|Contains per-indicator errors. Non-fatal. Other answers may have been saved successfully even when this list is non-empty.|68.0|
|`responseStatus`|[Response Status](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_response_status.md)|Indicates whether the API call succeeded or failed, along with a response code and message.|68.0|
