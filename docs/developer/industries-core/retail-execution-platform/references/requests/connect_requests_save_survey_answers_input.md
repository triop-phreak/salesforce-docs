---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3769b5bc6261053088fa7edad8aaa5ddfe585147a9592723837d4e65ddca22d6
title: Save Survey Answers Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/requests/connect_requests_save_survey_answers_input.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_requests_save_survey_answers_input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67c71a5a0315a2e65739bd0659b29913c9cece5c2f192365695a9d52109b9f97
products:
  - Consumer Goods
---
# Save Survey Answers Input

Input representation to create or update AssessmentTask and RetailVisitKpi records for a visit.

## JSON Example

```
{
  "visitId": "a0Vxx0000000001AAA",
  "storeCheckAnswers": [
    {
      "assessmentTaskId": null,
      "retailVisitKpiId": null,
      "taskDefinitionId": "a0Exx0000000001AAA",
      "taskIndicatorDefinitionId": "a0Ixx0000000001AAA",
      "indicatorDefinitionId": "a0Hxx0000000001AAA",
      "value": "Clean",
      "targetValue": "Clean",
      "lastValue": "Dirty",
      "status": "Completed",
      "shouldSavePresetValue": true,
      "shouldSaveAnswer": true
    }
  ],
  "productSurveyAnswers": [
    {
      "productId": "01txx0000000001AAA",
      "taskDefinitionId": "a0Exx0000000002AAA",
      "value": "12"
    }
  ],
  "deleteProductIds": []
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`visitId`|String|Stores the visit record ID.|Required|68.0|
|`storeCheckAnswers`|[Survey Answer](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_requests_survey_answer.md)[]|Contains store check indicator answers to save. Each entry corresponds to one indicator (AssessmentContext IN Store or InStore). Empty when no store check changes exist.|Optional|68.0|
|`productSurveyAnswers`|[Survey Answer](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_requests_survey_answer.md)[]|Contains product survey indicator answers to save. Each entry corresponds to one indicator for one product (AssessmentContext is StoreInStore). Empty when no product survey changes exist.|Optional|68.0|
|`deleteProductIds`|String[]|Contains Product2 IDs whose RetailVisitKpi records should be deleted for this visit. This field is used when the user removes a product from the survey (DELETE RetailVisitKpi WHERE Visit=visitId AND Product IN ids).|Optional|68.0|
