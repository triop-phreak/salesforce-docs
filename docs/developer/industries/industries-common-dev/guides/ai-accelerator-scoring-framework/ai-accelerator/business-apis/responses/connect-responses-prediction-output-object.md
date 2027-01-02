---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4392bc2ee1fe7555591c67153b80e8b433b2020f98fcc7675986323133b83fda
title: Prediction Output Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-accelerator-scoring-framework/ai-accelerator/business-apis/responses/connect-responses-prediction-output-object.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-prediction-output-object.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8cb7b5be67c543978531bed3d5620c6167e485dbc58356e5468a298b21f90856
products:
  - Industry Solutions
---

# Prediction Output Object

Prediction details for a given record.

## JSON Example

This example shows a sample predictionOutputObjects response.



```nolang
predictionOutputObjects": [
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
  ]
```

## Properties

| Property Name       | Type                                                            | Description                                                            | Filter Group and Version | Available Version |
| ------------------- | --------------------------------------------------------------- | ---------------------------------------------------------------------- | ------------------------ | ----------------- |
| `errors`            | [Error](https://developer.salesforce.com/docs/responses/connect-responses-error.md)[]        | List of errors encountered during the processing of the API request.   | Small, 62.0              | 62.0              |
| `isSuccess`         | Boolean                                                         | Indicates whether the request is successful (`true`) or not (`false`). | Small, 62.0              | 62.0              |
| `predictionOutput`  | [Prediction](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-prediction-output-output.md)[]   | Details of prediction.                                                 | Small, 62.0              | 62.0              |
| `predictionWarning` | [Prediction Warning](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-prediction-warning.md)[] | List of missing or out-of-bound fields identified during prediction.   | Small, 62.0              | 62.0              |
| `recordId`          | String                                                          | ID of the record for prediction.                                       | Small, 62.0              | 62.0              |
