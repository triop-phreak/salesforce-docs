---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ad9a4e4d3227001266fc90bfbad94b36f17d1447263f7e1b3106b896e5ffd3e
title: Predictions Version 2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-accelerator-scoring-framework/ai-accelerator/business-apis/resources/connect-resources-predictions-v2.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-predictions-v2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a960926af0ef901dc2aafbbcee8b7544da3b7cf426fdd47d3212fc1f32db6bac
products:
  - Industry Solutions
---

# Predictions Version 2

Identify the prediction scores for the given request which the customer service representatives can utilize to improve overall customer experience.

## Special Access Rules

You must have AI Accelerator enabled in your org.

## Resource



```nolang
/connect/aiaccelerator/v2/predictions
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/aiaccelerator/v2/predictions
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

62.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example



```nolang
{
  "usecaseName": "usecaseApiName",
  "predictionPlatform": "Einstein_on_Data_Cloud",
  "usecaseModelName": "usecaseNameApiName",
  "featureExtractorDevName": "featureExtractorIdentifier",
  "featureExtractorId": "a0Bx00000007YZzEAM",
  "featureExtractionParameters": [
    {
      "featureExtractionParametersMapValue": {
        "recordId": "01tx00000006j2DAAQ1"
      }
    }
  ],
  "records": {
    "wrappedList": [
      "a00x0000000CHa0AAG"
    ]
  },
  "scoringThreshold": "50",
  "maxInsights": 3,
  "sortingOrder": "ASC",
  "scoreFilterCriteria": "GreaterThanEquals"
}

```

### Properties

| Name                           | Type                                                                                                                 | Description                                                                                                                                                                                                                                                                                              | Required or Optional | Available Version |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `featureExtraction​Parameters` | [Feature Extraction Parameters Map Value](https://developer.salesforce.com/docs/industries/industries-common-dev/requests/connect-requests-feature-extraction-parameters-map-value.md)[] | Input parameters to extract the features that a model requires to make the prediction. Supports a maximum of 200 records..                                                                                                                                                                               | Optional             | 63.0              |
| `featureExtractor​DevName`     | String                                                                                                               | API name of the feature extractor record.                                                                                                                                                                                                                                                                | Optional             | 63.0              |
| `feature​ExtractorId`          | String                                                                                                               | ID of the feature extractor record from the [AIFeatureExtractor](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_objects_aifeatureextractor.htm) object. The specified feature extractor is used to extract the features for the prediction. | Optional             | 63.0              |
| `maxInsights`                  | Integer                                                                                                              | Maximum number of insights that can be returned by the response.                                                                                                                                                                                                                                         | Optional             | 62.0              |
| `predictionModel`              | String                                                                                                               | API name of the prediction model.                                                                                                                                                                                                                                                                        | Optional             | 62.0              |
| `predictionPlatform`           | String                                                                                                               | Platform on which the machine learning model is created and deployed.                                                                                                                                                                                                                                    | Optional             | 62.0              |
| `records`                      | String[]                                                                                                             | The IDs of the Salesforce records that are used as input features for model to make the prediction.                                                                                                                                                                                                      | Optional             | 62.0              |
| `scoreFilter​Criteria`         | String                                                                                                               | Criteria to filter the prediction scores based on the scoring threshold. Possible values are:<ul><li>GreaterThan</li><li>GreaterThanEquals</li><li>LesserThan</li></ul>                                                                                                                                  | Optional             | 62.0              |
| `scoringThreshold`             | Double                                                                                                               | Threshold value for which predictions aren't shown.                                                                                                                                                                                                                                                      | Optional             | 62.0              |
| `sortingOrder`                 | String                                                                                                               | Sorting order of multiple prediction card in a carousel. Possible values are: <ul><li>`Asc`</li><li>`Desc`</li></ul>                                                                                                                                                                                     | Optional             | 62.0              |
| `usecaseModel​Name`            | String                                                                                                               | API name of the usecase model that’s associated with the feature extractor.                                                                                                                                                                                                                              | Required             | 65.0              |
| `usecaseName`                  | String                                                                                                               | API name of the usecase definition record.                                                                                                                                                                                                                                                               | Required             | 62.0              |

## Response Body for POST

[Prediction Response](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-prediction-response.md)
