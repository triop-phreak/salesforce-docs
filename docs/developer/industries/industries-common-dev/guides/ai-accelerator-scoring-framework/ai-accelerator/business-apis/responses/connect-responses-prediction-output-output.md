---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1884c4b73773e4dea2c087f6bf162fabfda16c8549d6e71d5034da48fb4121fb
title: Prediction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-accelerator-scoring-framework/ai-accelerator/business-apis/responses/connect-responses-prediction-output-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-prediction-output-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d269a22a64f44c62e8f6bbe9afd7b084cbb1c338adfc229aadaa25ff2c0526d
products:
  - Industry Solutions
---

# Prediction

Output representation of prediction details.

## JSON Example

This example shows a sample prediction output details.



```nolang

      predictionOutput": [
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
      ]
```

## Properties

| Property Name           | Type                 | Description                                                                                         | Filter Group and Version | Available Version |
| ----------------------- | -------------------- | --------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `customAttributes`      | Map\<String, String> | Key-value pairs providing additional contextual details .                                           | Small, 62.0              | 62.0              |
| `customPredictionLabel` | String               | A human-readable summary or formatted text explaining the prediction outcome and its significance.. | Small, 62.0              | 62.0              |
| `predictionScore`       | Double               | Value of the prediction score.                                                                      | Small, 62.0              | 62.0              |
| `topPredictors`         | Predictor[]          | List of top predictors.                                                                             | Small, 62.0              | 62.0              |
