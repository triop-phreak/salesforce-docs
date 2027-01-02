---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5253695a7ac3b036bee3177bdd99312f7c08bc64c13caa8201a4f094420392b1
title: Prediction Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-accelerator-scoring-framework/ai-accelerator/business-apis/responses/connect-responses-prediction-response.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-prediction-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2f449690e0999babb0919b182ca073ac026baeba59bb93b5de09d1f75f1548c
products:
  - Industry Solutions
---

# Prediction Response

Predictions for a given request.

## JSON Example

This example shows a sample response.



```nolang
{
  "predictionModel": "Model1",
  "predictionType": "Classification",
  "predictionOutputObjects": [
    {
      "errors": [],
      "isSuccess": true,
      "predictionOutput": [
        {
          "customAttributes": {
            "STATUS": "Electrical Malfunction",
            "TIME": "120"
          },
          "customPredictionLabel": "60.0 % likelihood of Electrical Malfunction in next 120 days",
          "predictionScore": 60,
          "topPredictors": [
            {
              "contributionValue": 23.22,
              "predictorFields": [
                {
                  "label": "Service Type",
                  "name": "Service Type",
                  "value": "23.22"
                }
              ]
            }
          ]
        }
      ],
      "recordId": "recordId"
    }
  ],
  "predictionPlatform": "Einstein_on_Data_Cloud",
  "status": {
    "code": 200,
    "message": "Successful"
  },
  "usecaseName": "ancd"
}

```

| Property Name              | Type                                                                        | Description                                                                    | Filter Group and Version | Available Version |
| -------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `predictionModel`          | String                                                                      | API name of the prediction model.                                              | Small, 62.0              | 62.0              |
| `predictionOutput​Objects` | [Prediction Output Object](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-prediction-output-object.md)[] | Prediction for a specified record.                                             | Small, 62.0              | 62.0              |
| `predictionPlatform`       | String                                                                      | Machine learning platform that is used to make the prediction for a use case.. | Small, 62.0              | 62.0              |
| `predictionType`           | String                                                                      | Type of prediction. For example: Regression, Binary Classification.            | Small, 62.0              | 62.0              |
| `status`                   | [Status](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-status.md)[]                                     | Status of the request.                                                         | Small, 62.0              | 62.0              |
| `usecaseName`              | String                                                                      | API name of the usecase definition.                                            | Small, 62.0              | 62.0              |
