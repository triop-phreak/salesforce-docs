---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5a2b366f66097c190d120e54646e002ff8e6cdb74744d9c0cdfa513809b4a7d
title: Prediction Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-accelerator-scoring-framework/requests/connect-requests-prediction-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-prediction-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6f635a1b0270d0c2e17216443fab850a8d43decf94f90bbfa1e206639cca4f9
products:
  - Industry Solutions
---

# Prediction Input

Input representation of the features for which predictions are to be fetched.

## JSON Example

An example of `inputType` as `Records`.



```nolang
{
  "usecaseDevname": "AIUsecaseDefinitionIdentifier",
  "predictionDefinition": "PredictionDefinitionIdentifier",
  "inputType": "Records",
  "records": {
    "wrappedList": [
      "a00x0000000CHa0AAG"
    ]
  },
  "insightsSettings": {
    "insightsSettings": {
      "maxSuggestionCount": 1,
      "maxInsights": 1,
      "suggestionImpactMinimumPct": 0
    }
  },
  "insightColumnMap": {
    "columnMap": {
      "INSIGHT1.Name": "Demo__c.InsightName1Override__c",
      "INSIGHT1.Value": "Demo__c.InsightValue1__c",
      "INSIGHT1.Impact": "Demo__c.InsightImpact1__c"
    }
  },
  "suggestionColumnMap": {
    "columnMap": {
      "SUGGESTION1.Name": "Demo__c.RecommendationName1__c",
      "SUGGESTION1.Value": "Demo__c.RecommendationValue1__c",
      "SUGGESTION1.Impact": "Demo__c.RecommendationImpact1Override__c"
    }
  },
..”scorePersistenceColumn”:”Demo__c.Score__c”,
..”enableInsightPersistence”:true,
  "enableScorePersistence": true,
..”enableSuggestionPersistence”:true,
  "async": false
}
```

An example of `inputType` as `RawData`.



```nolang
{
  "usecaseDevname": "AIUsecaseDefinitionIdentifier",
  "predictionDefinition": "PredictionDefinitionIdentifier",
  "inputType": "RawData",
  "columnNames": {
    "wrappedList": [
      "corp_year_week__c",
      "sap_source_id__c",
      "sap_ppg_id__c",
      "sales_units__c"
    ]
  },
  "rawData": {
    "rawData": [
      {
        "rawDataInputWrap": {
          "rawDataInput": [
            "202016",
            "0YQx0000000CaS8GAK",
            "01tx00000006j2DAAQ",
            "20"
          ]
        }
      },
      {
        "rawDataInputWrap": {
          "rawDataInput": [
            "202016",
            "0YQx0000000CaS8GAK",
            "01tx00000006j2DAAQ",
            "20000"
          ]
        }
      }
    ]
  },
  "featureColumnMap": {
    "columnMap": {
      "corp_year_week__c": "Demo__c.YearWeekFeature__c",
      "sap_source_id__c": "Demo__c.StoreIdFeature__c",
      "sap_ppg_id__c": "Demo__c.ProductIdFeature__c",
      "sales_units__c": "Demo__c.SalesUnitsFeatureOverride__c"
    }
  },
  "enableFeaturePersistence": true
}
```

An example of `inputType` as `RecordOverrides`.



```nolang
{
  "usecaseDevname": "AIUsecaseDefinitionIdentifier",
  "predictionDefinition": "PredictionDefinitionIdentifier",
  "inputType": "RecordOverrides",
  "records": {
    "wrappedList": [
      "a00x0000000CHa0AAG"
    ]
  },
  "columnNames": {
    "wrappedList": [
      "corp_year_week__c",
      "sap_source_id__c",
      "sap_ppg_id__c",
      "sales_units__c"
    ]
  },
  "rawData": {
    "rawData": [
      {
        "rawDataInputWrap": {
          "rawDataInput": [
            "202016",
            "0YQx0000000CaS8GAK",
            "01tx00000006j2DAAQ",
            "20"
          ]
        }
      },
      {
        "rawDataInputWrap": {
          "rawDataInput": [
            "202016",
            "0YQx0000000CaS8GAK",
            "01tx00000006j2DAAQ",
            "20000"
          ]
        }
      }
    ]
  }
}
```

An example of `inputType` as `ExtractedRawData`.



```nolang
{
  "usecaseDevname": "AIUsecaseDefinitionIdentifier",
  "predictionDefinition": "PredictionDefinitionIdentifier",
  "inputType": "ExtractedRawData",
..”featureExtractorDevName”: “featureExtractorIdentifier”,
  "featureExtractionParameters": {
    "featureExtractionParameters": [
      {
        "featureExtractionParametersMapValue": {
          "recordId": "01tx00000006j2DAAQ1",
          "rawData": {
            "corp_year_week__c": "202016"
          }
        }
      }
    ]
  },
  "enableFeaturePersistence": true
}
```

An example of `inputType` as `ExtractedRecordOverrides`.



```nolang
{
  "usecaseDevname": "AIUsecaseDefinitionIdentifier",
  "predictionDefinition": "PredictionDefinitionIdentifier",
  "inputType": "ExtractedRecordOverrides",
  "records": {
    "wrappedList": [
      "a00x0000000CHa0AAG"
    ]
  },
..”featureExtractorDevName”: “featureExtractorIdentifier”,
  "featureExtractionParameters": {
    "featureExtractionParameters": [
      {
        "featureExtractionParametersMapValue": {
          "recordId": "01tx00000006j2DAAQ1"
        }
      }
    ]
  }
}
```

## Properties

| Name                          | Type                                                                                                          | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Required or Optional                                                                                                                                                                                                     | Available Version |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------- |
| `async`                       | Boolean                                                                                                       | Indicates whether the execution mode is async (`true`) or not (`false`).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Optional                                                                                                                                                                                                                 | 55.0              |
| `columnNames`                 | String[]                                                                                                      | Comma-separated list of column names representing the columns that the model analyzes. These are the features that are inputs to the model for predicting the scores.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Optional<br>Note: This field is required when type is `rawdata` or `recordOverrides`.                                                                                                                                    | 55.0              |
| `enableFeaturePersistence`    | Boolean                                                                                                       | Indicates whether you want to persist the features (`true`) or not (`false`).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Optional<br>Note: This field is required only if raw data or when features are extracted.                                                                                                                                | 55.0              |
| `enableInsightPersistence`    | Boolean                                                                                                       | Indicates whether you want to persist the insights (`true`) or not (`false`).<br>Note: The `enableScorePersistence` field must be enabled to persist insights.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Optional                                                                                                                                                                                                                 | 55.0              |
| `enableScorePersistence`      | Boolean                                                                                                       | Indicates whether you want to persist the prediction scores (`true`) or not (`false`).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Optional                                                                                                                                                                                                                 | 55.0              |
| `enableSuggestionPersistence` | Boolean                                                                                                       | Indicates whether you want to persist the suggestions (`true`) or not (`false`).<br>Note: The `enableScorePersistence` field must be enabled to persist suggestions.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Optional                                                                                                                                                                                                                 | 55.0              |
| `enrichModelClassification`   | Boolean                                                                                                       | Indicates whether you want to retrieve the classification model type and the classification threshold (`true`) or not (`false`).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Optional                                                                                                                                                                                                                 | 55.0              |
| `enrichModelFeatures`         | Boolean                                                                                                       | Indicates whether you want to retrieve the model feature details, including label and data type (`true`) or not (`false`).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Optional                                                                                                                                                                                                                 | 55.0              |
| `enrichPredictionDefinition`  | Boolean                                                                                                       | Indicates whether you want to retrieve the prediction definition label (`true`) or not (`false`).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Optional                                                                                                                                                                                                                 | 55.0              |
| `featureColumnMap`            | Map\<String, String>                                                                                          | Represents the map that contains which features must be persisted and where they must be persisted. The key-value pair must contain:<ul><li>`key`—Feature name</li><li>`value`—ResponseObjects (configured in the Admin UI setup).FieldName</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Optional                                                                                                                                                                                                                 | 55.0              |
| `featureExtractorDevName`     | String                                                                                                        | The API name of the feature extractor record.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Optional<br>Note: This field is required when the `usecaseModel` doesn’t have a default Feature Extractor and the input type is `ExtractedRawData` or `ExtractedRecordOverrides`.                                        | 55.0              |
| `featureExtractionParameters` | [Feature Extraction Parameters Field Map Value](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-feature-extraction-parameters-map-valu.md)[] | Represents the input parameters that are required by the Feature Extractor to extract the features that a model requires to make the prediction. Supports a maximum of 200 records.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Optional<br>Note: This field is required when the input type is `ExtractedRawData` or `ExtractedRecordOverrides`.                                                                                                        | 55.0              |
| `featureExtractorId`          | String                                                                                                        | The ID of the feature extractor record from the [AIFeatureExtractor](https://developer.salesforce.com/docs/industries/industries-common-dev/ai-accelerator/standard-objects/sforce-api-objects-aifeatureextractor.md) object. The specified feature extractor is used to extract the features for the prediction.<br>For information on the custom feature extractor interface implementation, see [CustomFeatureExtractor Interface](https://developer.salesforce.com/docs/industries/industries-common-dev/ai-accelerator/apex-namespace/ns-aiaccelerator/customfeatureextractor/apex-interface-aiaccelerator-customfeatureextractor.md).                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Optional                                                                                                                                                                                                                 | 55.0              |
| `historyReferencePoint`       | String                                                                                                        | Represents a reference point for a comparison between current and previous prediction scores.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Optional                                                                                                                                                                                                                 | 55.0              |
| `inputType`                   | String                                                                                                        | The type of input used to make the prediction. Supports a maximum of 200 records.<br>Possible values are:<br><ul><li>`Records`—All the features for a model are present in the Salesforce database.</li><li>`RawData`—All the features for a model are provided in the API request itself.</li><li>`RecordOverrides`—The API reads a part of the features for the model from the Salesforce database by using the specified record Id. The remaining features are provided in the API request as raw data.</li><li>`ExtractedRawData`—The API computes some or all the features for the model at runtime using the configured Feature Extractor, others can be passed as raw data in the API request.</li><li>`ExtractedRecordOverrides`—The API computes some features for the model at run time by using the configured Feature Extractor. For the remaining features, the API refers to the Salesforce database through the specified record ID.</li></ul> | Required                                                                                                                                                                                                                 | 55.0              |
| `insightColumnMap`            | Map\<String, String>                                                                                          | Represents the map that contains which insight's Name/Value must be persisted, and to which object they must be persisted. The key-value pair must contain:<ul><li>`key`—INSIGHT1.Name / INSIGHT1.Value (up to maximum of 3 insights Name/Value)</li><li>`value`—ResponseObjects (configured in the Admin UI setup).FieldName</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Optional                                                                                                                                                                                                                 | 55.0              |
| `insightsSettings`            | Map\<String, Integer>                                                                                         | A map for configuring insight settings. <br>Here are the settings that contribute to the prediction score:<br><ul><li>`maxInsights`—Maximum number of insights that you want the machine learning model to generate.</li><li>`maxSuggestionCount`—Maximum number of suggestions that you want the machine learning model to generate.</li><li>`suggestionImpactMinimumPct`—Minimum eligible percentage for improving the prediction score based on suggestions.</li></ul><br>For more information, see [Define Maximum Suggestions and Insights](https://help.salesforce.com/s/articleView?id=ind.ai_accelerator_define_suggestions_and_insights_count.htm&type=5) in the AI Accelerator Admin Guide.                                                                                                                                                                                                                                                         | Optional                                                                                                                                                                                                                 | 55.0              |
| `predictionDefinition`        | String                                                                                                        | The developer name or API name from the DiscoveryGoal object.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Required                                                                                                                                                                                                                 | 55.0              |
| `rawData`                     | [Raw Data Input Wrap](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-raw-data-input-wra.md)[]                                               | A two-dimensional array of row values in which each row is a comma-separated list of values for features provided in `columnNames`. Supports a maximum of 200 records.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Optional<br>Note: This field is required when the input type is `RawData` or `RecordOverrides`.                                                                                                                          | 55.0              |
| `records`                     | String[]                                                                                                      | The IDs of the Salesforce record that is used as input features for model to make the prediction.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Optional<br>Note: This field is required when the input type is `Records`, `RecordOverrides`, or `ExtractedRecordOverrides`.                                                                                             | 55.0              |
| `scorePersistenceColumn`      | String                                                                                                        | The name and value of the score that must be persisted, and to which object it must be persisted. The valid format is ResponseObject.FieldName.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Optional. <br>Note: This field is required when `enableScorePersistence` is set to true. If `enableScorePersistence` is true and the value isn’t specified, the score column map from the setup page is used by default. | 55.0              |
| `suggestionColumnMap`         | Map\<String, String>                                                                                          | Represents the map that contains which suggestions Name/Value must be persisted, and to which object they must be persisted. The key-value pair must contain:<ul><li>`key`—SUGGESTION1.Name / SUGGESTION1.Value (maximum of 5 suggestions Name/Value)</li><li>`value`—ResponseObjects (configured in the Admin UI setup).FieldName</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Optional                                                                                                                                                                                                                 | 55.0              |
| `usecaseDefinition`           | String                                                                                                        | The ID of the usecase definition record from the [AIUsecaseDefinition](https://developer.salesforce.com/docs/industries/industries-common-dev/ai-accelerator/standard-objects/sforce-api-objects-aiusecasedefinition.md) object.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Optional                                                                                                                                                                                                                 | 55.0              |
| `usecaseDevname`              | String                                                                                                        | The API name of the usecase definition record.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Required                                                                                                                                                                                                                 | 55.0              |
