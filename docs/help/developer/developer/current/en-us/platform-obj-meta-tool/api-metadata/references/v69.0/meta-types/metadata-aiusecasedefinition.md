---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3879e0b5ea559c7dd6e9aaad2702372a1ccc835557faddacc062a21b4c151bc
title: AIUsecaseDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-aiusecasedefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-aiusecasedefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9db93e08965296d32503a6f7f89d2900b4c39c8dd2f9ce70e1fac5f3e533063c
products:
  - Salesforce Platform
---

# AIUsecaseDefinition

Represents a collection of fields in your Salesforce org used to define a machine learning use case and get real-time predictions.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

AIUsecaseDefinition components have the suffix `.aiUsecaseDefinitions` and are stored in the `aiUsecaseDefinitions` folder.

## Version

Introduced in API version 56.0.

## Special Access Rules

The AIUsecaseDefinition object is available when the admin settings for AI Accelerator and for the product related to the use case are enabled. The Salesforce org must have the CRM Plus license and the product’s CRM license.

## Fields

### aiUsecaseFieldMappings

- **Type:** [AIUsecaseFieldMapping[]](#aiusecasefieldmapping-type)
- **Required:** No
- **Description:** The field mappings for the use case definition. Each use case definition can have multiple field mappings.

### aiUsecaseModels

- **Type:** [AIUsecaseModel[]](#aiusecasemodel-type)
- **Required:** No
- **Description:** The models for the use case definition. Each use case definition can have multiple use case models.

### creatorType

- **Type:** CreatorType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

A user-friendly name for the use case definition, which is defined when the use case definition is created.

### maximumInsightCount

- **Type:** int
- **Required:** No
- **Description:** The maximum number of insights returned by the scoring response.

### maximumRecommendationCount

- **Type:** int
- **Required:** No
- **Description:** The maximum number of recommendations returned by the Next Best Action Strategy.

### maximumSuggestionCount

- **Type:** int
- **Required:** No
- **Description:** The maximum number of suggestions returned by the scoring response.

### primaryResponseObject

- **Type:** string
- **Required:** No
- **Description:** The primary object in which the scoring response is stored based on the specified field mapping.

### recommendationResponseObject

- **Type:** string
- **Required:** No
- **Description:** The recommendation response object associated with the use case definition.

### recommendationSource

- **Type:** RcmdSourceType (enumeration of type string)
- **Required:** No
- **Description:** The tool or platform that generates recommendations. Available in API version 57.0 and later.
- **Possible values:**
  - **Next_Best_Action_Flow**
  - **None**

### secondaryResponseObject

- **Type:** string
- **Required:** No
- **Description:** The object in which the scoring response is stored based on the specified field mapping.

### shouldSaveFeatures

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether to save the features extracted for the scoring request (`true`) or not (`false`).

### shouldSaveInsights

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether to save the prediction insights that are used to generate the score (`true`) or not (`false`).

### shouldSaveRecommendation

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether to save the recommendation (`true`) or not (`false`).

### shouldSaveRequestResponse

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether to save the request response (`true`) or not (`false`).

### shouldSaveScore

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether to save the prediction score (`true`) or not (`false`).

### shouldSaveSuggestions

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether to save the suggestions for improving the prediction score (`true`) or not (`false`).

### suggestionImpactMinimumPct

- **Type:** int
- **Required:** No
- **Description:** The minimum eligible percentage for improving the existing prediction score based on the suggestions. Suggestions with an impact greater than the specified percentage on the score are displayed on the prediction scorecard.

### usecaseName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of the use case definition.

## AIFeatureExtractor Type

Represents information about the feature extractor that’s used to retrieve the input data for the use case model that’s used to generate predictions.

### Fields

#### batchInputSourceIdentifier

- **Type:** string
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** The identifier of the input source of the features computed by batch jobs, which can be used by a model for generating predictions.

#### batchInputSourceInformation

- **Type:** string
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** The information about the batch input source, including query parameters, objects, field mappings, and filter criteria.

#### batchInputSourceType

- **Type:** BatchInputSourceType (enumeration of type string)
- **Required:** No
- **Description:** The input source of the features computed in batch jobs.

#### className

- **Type:** string
- **Required:** No
- **Description:** Required.

The ID of the Apex class created for the feature extractor.

#### developerName

- **Type:** string
- **Required:** Yes
- **Description:** The unique name for the feature extractor.

#### extractorType

- **Type:** ExtractorType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The type of the feature extractor.

The default value is `APEX`.
- **Possible values:**
  - **APEX**
  - **JAVA**
  - **HYBRID**

#### featureInputType

- **Type:** FeatureInputType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The type of feature input that’s used in generating predictions. Available in API version 57.0 and later.
- **Possible values:**
  - **Realtime_Input**
  - **Sample_Input**
  - **Batch_Input**
  - **Batch_And_Realtime_Input**

#### inputContext

- **Type:** string
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** The JSON file with features that act as context for the feature extractor. This data can also include the data in the uploaded CSV file.

#### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

A user-friendly name for the feature extractor, which is defined when the feature extractor is created.

## AIUsecaseFieldMapping Type

Represents information about the field mapping to store extracted features, prediction scores, prediction insights, and use case suggestions in the response object.

### Fields

#### additionalFieldInformation

- **Type:** string
- **Required:** No

#### customPredictionLabel

- **Type:** string
- **Required:** No

#### developerName

- **Type:** string
- **Required:** Yes
- **Description:** The unique name for the field mapping in the use case definition.

#### joinFieldInformation

- **Type:** string
- **Required:** No

#### mappedFieldName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of the field where the scoring response is stored.

#### mappedFieldType

- **Type:** MappedFieldType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The type of the mapped field.

The default value is `FEATURE`.
- **Possible values:**
  - **FEATURE**
  - **PREDICTION_SCORE**
  - **INSIGHT**
  - **SUGGESTION**
  - **SECONDARY_RESPONSE_RECORD_ID**
  - **RECOMMENDATION_RESPONSE_RECORD_ID**
  - **RECOMMENDATION**

#### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

A user-friendly name for the use case field mapping, which is defined when the field mapping is created.

#### responseFieldName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of the response object’s field that’s mapped to the field storing the score.

#### responseObject

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The object whose field is mapped to the field storing the score. It’s either the PrimaryResponseObject or the SecondaryResponseObject specified in the AIUsecaseDefinition object.

#### sequenceNumber

- **Type:** int
- **Required:** No
- **Description:** The sequence number for the information stored in the field mapping.

## AIUsecaseModel Type

Represents information about the machine learning models that generate predictions for your use case.

### Fields

#### aiFeatureExtractors

- **Type:** [AIFeatureExtractor[]](#aifeatureextractor-type)
- **Required:** No
- **Description:** The AI feature extractors to retrieve the input data.

#### arePredctGenInRealTime

- **Type:** boolean
- **Required:** Yes

#### defaultFeatureExtractor

- **Type:** [AIFeatureExtractor](#aifeatureextractor-type)
- **Required:** No
- **Description:** The default AI feature extractor to retrieve the input data.

#### developerName

- **Type:** string
- **Required:** Yes
- **Description:** The unique name for the use case model.

#### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

A user-friendly name for the use case model, which is defined when the use case model is created.

#### predictionDefinition

- **Type:** string
- **Required:** No
- **Description:** The unique identifier of the prediction definition that’s related to the use case model. This identifier can be an external ID. If you use Einstein Discovery to create models, the `predictionDefinition` field stores the developer name of the record.

#### predictionPlatform

- **Type:** PredictionPlatform (enumeration of type string)
- **Required:** Yes
- **Introduced:** API version 57.0
- **Description:** Required.

The platform on which the machine learning model is created and deployed. The default value is `Einstein_Discovery`.
- **Possible values:**
  - **Data_Cloud**
  - **Default** — For internal use only.
  - **Einstein_Discovery**
  - **Einstein_on_Data_Cloud** — Available in API version 63.0 and later.

## Declarative Metadata Sample Definition

The following is an example of an AIUsecaseDefinition component.

```
<?xml version="1.0" encoding="UTF-8"?>
<AIUsecaseDefinition xmlns="http://soap.sforce.com/2006/04/metadata">
    <aiUsecaseFieldMappings>
        <developerName>DevNamee1</developerName>
        <mappedFieldName>Name</mappedFieldName>
        <mappedFieldType>INSIGHT</mappedFieldType>
        <masterLabel>DevName</masterLabel>
        <responseFieldName>AnnualRevenue</responseFieldName>
        <responseObject>Lead</responseObject>
        <sequenceNumber>2</sequenceNumber>
    </aiUsecaseFieldMappings>
    <aiUsecaseFieldMappings>
        <developerName>DevNamee2</developerName>
        <mappedFieldName>Value</mappedFieldName>
        <mappedFieldType>INSIGHT</mappedFieldType>
        <masterLabel>DevName</masterLabel>
        <responseFieldName>Id</responseFieldName>
        <responseObject>Account</responseObject>
        <sequenceNumber>2</sequenceNumber>
    </aiUsecaseFieldMappings>
    <aiUsecaseFieldMappings>
        <developerName>DevNamee3</developerName>
        <mappedFieldName>Score</mappedFieldName>
        <mappedFieldType>PREDICTION_SCORE</mappedFieldType>
        <masterLabel>DevName</masterLabel>
        <responseFieldName>Company</responseFieldName>
        <responseObject>Lead</responseObject>
    </aiUsecaseFieldMappings>
    <aiUsecaseFieldMappings>
        <developerName>DevNamee4</developerName>
        <mappedFieldName>RecordId</mappedFieldName>
        <mappedFieldType>SECONDARY_RESPONSE_RECORD_ID</mappedFieldType>
        <masterLabel>DevName</masterLabel>
        <responseFieldName>Address</responseFieldName>
        <responseObject>Lead</responseObject>
        <joinFieldInformation>joinFieldInformation</joinFieldInformation>
    </aiUsecaseFieldMappings>
    <aiUsecaseFieldMappings>
        <developerName>DevName5</developerName>
        <mappedFieldName>DevName4</mappedFieldName>
        <mappedFieldType>PREDICTION_SCORE_INPUT</mappedFieldType>
        <masterLabel>DevName</masterLabel>
        <responseFieldName>Address</responseFieldName>
        <responseObject>Lead_Dmo</responseObject>
        <joinFieldInformation>{"recordIdField":"Value2","recordIdObject":"Value1","recordJoinRelation":"Value3"}</joinFieldInformation>
    </aiUsecaseFieldMappings>
    <aiUsecaseFieldMappings>
        <developerName>DevName6</developerName>
        <mappedFieldName>DevName5</mappedFieldName>
        <mappedFieldType>PREDICTION_SCORE_INPUT</mappedFieldType>
        <masterLabel>DevName</masterLabel>
        <responseFieldName>Address</responseFieldName>
        <responseObject>Lead_Dmo</responseObject>
        <joinFieldInformation>{"recordIdField":"Value2","recordIdObject":"Value1","recordJoinRelation":"Value3"}</joinFieldInformation>
        <additionalFieldInformation>{"customPredictionAttributes":[{"id":1,"fieldLabel":"Label 1","sourceField":"Total_Spend_c__c"},{"id":2,"fieldLabel":"Label 2","sourceField":"Predicted_Churned2_recommendation_impact__c"}]}</additionalFieldInformation>
        <customPredictionLabel>%%SCORE%%</customPredictionLabel>
    </aiUsecaseFieldMappings>
    <aiUsecaseModels>
        <aiFeatureExtractors>
            <className>01pxx0000004X2CAAU</className>
            <extractorType>APEX</extractorType>
            <developerName>DevNamee2</developerName>
            <masterLabel>DevName</masterLabel>
            <featureInputType>Realtime_Input</featureInputType>
            <inputContext>"{columnNames=[column1, column2], rawData=[S, 315090]}"</inputContext>
            <batchInputSourceIdentifier>DatasetName</batchInputSourceIdentifier>
            <batchInputSourceType>CRMA</batchInputSourceType>
            <batchInputSourceInformation>{"streamingTransformName":"SDT_Name","recordIdField":"fieldname","featureFieldsMapping":{"feature1":"field1","feature2":"field2"},"streaminTransformLabel":"SDT_Label","batchInputSourceLabel":"DMO_Label"}</batchInputSourceInformation>
        </aiFeatureExtractors>
        <defaultFeatureExtractor>
            <className>01pxx0000004X0aAAE</className>
            <extractorType>APEX</extractorType>
            <developerName>DevNamee1</developerName>
            <masterLabel>DevName</masterLabel>
            <featureInputType>Realtime_Input</featureInputType>
            <inputContext>"{columnNames=[column1, column2], rawData=[S, 315090]}"</inputContext>
            <batchInputSourceIdentifier>DatasetName</batchInputSourceIdentifier>
            <batchInputSourceType>CRMA</batchInputSourceType>
            <batchInputSourceInformation>{"streamingTransformName":"SDT_Name","recordIdField":"fieldname","featureFieldsMapping":{"feature1":"field1","feature2":"field2"},"streaminTransformLabel":"SDT_Label","batchInputSourceLabel":"DMO_Label"}</batchInputSourceInformation>
        </defaultFeatureExtractor>
        <developerName>DevNamee1</developerName>
        <masterLabel>DevName</masterLabel>
        <predictionDefinition>PredictionDefinitionD</predictionDefinition>
        <predictionPlatform>Einstein_Discovery</predictionPlatform>
        <arePredctGenInRealTime>true</arePredctGenInRealTime>
    </aiUsecaseModels>
    <aiUsecaseModels>
        <developerName>DevNamee2</developerName>
        <masterLabel>DevName</masterLabel>
        <predictionDefinition>PredictionDefinitionBA</predictionDefinition>
        <predictionPlatform>Einstein_Discovery</predictionPlatform>
        <arePredctGenInRealTime>true</arePredctGenInRealTime>
    </aiUsecaseModels>
    <aiUsecaseModels>
        <developerName>DevNamee3</developerName>
        <masterLabel>DevName</masterLabel>
        <predictionDefinition>PredictionDefinitionCA</predictionDefinition>
        <predictionPlatform>Einstein_Discovery</predictionPlatform>
        <arePredctGenInRealTime>true</arePredctGenInRealTime>
    </aiUsecaseModels>
    <aiUsecaseModels>
        <developerName>DevName4</developerName>
        <masterLabel>DevName</masterLabel>
        <predictionDefinition>Model1</predictionDefinition>
        <predictionPlatform>Data_Cloud</predictionPlatform>
        <arePredctGenInRealTime>false</arePredctGenInRealTime>
    </aiUsecaseModels>
    <aiUsecaseModels>
        <developerName>DevName5</developerName>
        <masterLabel>DevName</masterLabel>
        <predictionDefinition>Model1</predictionDefinition>
        <predictionPlatform>Einstein_on_Data_Cloud</predictionPlatform>
        <arePredctGenInRealTime>false</arePredctGenInRealTime>
    </aiUsecaseModels>
    <masterLabel>DevName</masterLabel>
    <maximumInsightCount>3</maximumInsightCount>
    <maximumSuggestionCount>3</maximumSuggestionCount>
    <maximumRecommendationCount>3</maximumRecommendationCount>
    <primaryResponseObject>Lead</primaryResponseObject>
    <secondaryResponseObject>Account</secondaryResponseObject>
    <recommendationResponseObject>Contact</recommendationResponseObject>
    <shouldSaveFeatures>true</shouldSaveFeatures>
    <shouldSaveInsights>true</shouldSaveInsights>
    <shouldSaveRecommendation>false</shouldSaveRecommendation>
    <shouldSaveRequestResponse>false</shouldSaveRequestResponse>
    <shouldSaveScore>true</shouldSaveScore>
    <shouldSaveSuggestions>true</shouldSaveSuggestions>
    <suggestionImpactMinimumPct>50</suggestionImpactMinimumPct>
    <usecaseName>FTestSampleMLUsecase</usecaseName>
    <recommendationSource>Next_Best_Action_Flow</recommendationSource>
    <creatorType>INTERNAL_USER</creatorType>
</AIUsecaseDefinition>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>*AIUsecaseDefinition*</name>
    </types>
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

