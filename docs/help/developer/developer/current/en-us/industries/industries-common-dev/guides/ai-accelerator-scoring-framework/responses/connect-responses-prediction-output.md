---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e956154ac7ad4913bbd32e25f9fa194c3ffc0ed3a9ad88f54e7cd20857c43cc
title: Prediction Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-accelerator-scoring-framework/responses/connect-responses-prediction-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-prediction-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50b35eb1e399978575433b53ef549fc65f8efded23f9b94f8a53a633d242a5c5
products:
  - Industry Solutions
---

# Prediction Output

Output representation of the prediction request.

## Properties

| Property Name                       | Type                                                          | Description                                                                                                                                                                                                                            | Filter Group and Version | Available Version |
| ----------------------------------- | ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `batchDatasource`                   | String                                                        | The batch data source name where batch-computed features are stored.<br>Note: The batch data source name is null when the feature input used to generate predictions is real-time.                                                     | Small, 57.0              | 57.0              |
| `classificationThreshold`           | Double                                                        | The classification threshold value to derive the type of model to be used for prediction. If prediction score is higher/lower than this threshold, positive/negative prediction labels are displayed based on scorecard configuration. | Small, 55.0              | 55.0              |
| `classificationType`                | String                                                        | Specifies the classification model type. For example. Binary or ternary.                                                                                                                                                               | Small, 55.0              | 55.0              |
| `executionModeWarning`              | String                                                        | Indicates the change in execution mode from user specified to default mode configuration.                                                                                                                                              | Small, 54.0              | 54.0              |
| `featureExtractor`                  | String                                                        | The class name of the feature extractor implementation used for the prediction.                                                                                                                                                        | Small, 54.0              | 54.0              |
| `featureExtractorIdentifier`        | String                                                        | The API name of the feature extractor record.                                                                                                                                                                                          | Small, 57.0              | 57.0              |
| `featureExtractorType`              | String                                                        | The feature extractor type used for the prediction.<br>Possible values are:<br><ul><li>`Apex`</li><li>`Hybrid`</li><li>`Java`</li></ul>                                                                                                | Small, 54.0              | 54.0              |
| `featureInputType`                  | String                                                        | The type of feature input used in generating predictions.<br>Possible values are:<br><ul><li>`Realtime_Input`</li><li>`Sample_Input`</li><li>`Batch_Input`</li></ul>                                                                   | Small, 57.0              | 57.0              |
| `inputType`                         | String                                                        | The type of input used to make the prediction.                                                                                                                                                                                         | Small, 55.0              | 55.0              |
| `insightsSettings`                  | Map\<String, Integer>                                         | A map for configuring insight settings.                                                                                                                                                                                                | Small, 55.0              | 55.0              |
| `modelFeatures`                     | [Model Feature](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-model-featur.md)[]          | Specifies additional details of the model feature, including name, label, and data type.                                                                                                                                               | Small, 55.0              | 55.0              |
| `outcomeGoal`                       | String                                                        | Indicates whether predDef maximizes or minimizes the field value.                                                                                                                                                                      | Small, 55.0              | 55.0              |
| `predictionDefinition`              | String                                                        | The model developer name or API name used to make prediction.                                                                                                                                                                          | Small, 55.0              | 55.0              |
| `predictionDefinitionLabel`         | String                                                        | The label corresponding to the model ID used for prediction.                                                                                                                                                                           | Small, 55.0              | 55.0              |
| `predictionPersistenceErrorMessage` | String                                                        | Indicates that an error occurred during persistence of prediction results or features.                                                                                                                                                 | Small, 54.0              | 54.0              |
| `predictionPlatform`                | String                                                        | The machine learning platform that is used to make the prediction for a use case.                                                                                                                                                      | Small, 55.0              | 55.0              |
| `predictions`                       | [Prediction Object](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-prediction-object.md)[] | A list of prediction results.                                                                                                                                                                                                          | Small, 55.0              | 55.0              |
| `primaryResponseObjRecordIds`       | String[]                                                      | Indicates the list of recordIds where the response is persisted in primary response object.                                                                                                                                            | Small, 55.0              | 55.0              |
| `requestId`                         | String                                                        | The unique identifier for the request to be generated and used for listening to notifications in the async mode of the execution.                                                                                                      | Small, 55.0              | 55.0              |
| `secondaryResponseObjRecordIds`     | String[]                                                      | Indicates the list of recordIds where the response is persisted in secondary response object.                                                                                                                                          | Small, 55.0              | 55.0              |
| `status`                            | Status                                                        | Indicates whether the call succeeded or failed, and in case of failure, specifies the reason.                                                                                                                                          | Small, 55.0              | 55.0              |

## JSON Example



```nolang
{
  "Prediction Purpose": "Use case Name Eg: Smart Selling Visit Recommendation",
  "Prediction Platform": "Einstein Discovery / Einstein Platform (optional)",
  "Prediction Definition": "PredictionDefinitionIdentifier",
  "batchDatasource": “ApexSSVisitRecommendationsDataSource”,
  "Input Type": "ExtractedRecordOverrides",
  "featureInputType": "Sample_Input",
  "Feature Extractor Type": "Hybrid",
  "featureExtractorIdentifier": "ApexSSVisitRecommendationsExtractor",
  "Feature Extractor": "SSVisitRecommendationsFeatureExtractorClass",
  "Primary Response Obj RecordIds": [
    "a00x0000000CHa0AAG",
    "a00x0000000CHa0XXY"
  ],
  "Secondary Response Obj RecordIds": [
    "a00x0000000CHa0PPS",
    "a00x0000000CHa0QQW"
  ],
  "predictions": [
    {
      "model": {
        "id": "1OtRM000000002b0AA"
      },
      "prediction": {
        "score": 799315.4282959097,
        "insights": [
          {
            "columns": [
              {
                "columnName": "Has Line Item",
                "columnValue": "true"
              }
            ],
            "value": 553763.66105859
          }
        ]
      },
      "status": "Success"
    },
    {
      "model": {
        "id": "1OtRM000000002b0AA"
      },
      "prediction": {
        "score": 799315.4282959097,
        "insights": [
          {
            "columns": [
              {
                "columnName": "Has Line Item",
                "columnValue": "true"
              }
            ],
            "value": 543763.66105859
          }
        ]
      },
      "status": "Success"
    }
  ],
  "insightSettings": {
    "maxPrescriptions": 0,
    "maxInsights": 0
  }
}
```
