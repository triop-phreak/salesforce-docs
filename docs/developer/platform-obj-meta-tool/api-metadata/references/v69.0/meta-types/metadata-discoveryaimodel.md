---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b3bc84073be157c07794eb348c581bf69ac068cb27f05ef2ed07c49b50e55ff
title: DiscoveryAIModel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-discoveryaimodel.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-discoveryaimodel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 12cb13f9dc0f209e36aa8d02fec3d7aa70f3c3b90834883eae9ad19df608f64e
products:
  - Salesforce Platform
---

# DiscoveryAIModel

Represents the metadata associated with a model used in Einstein Discovery.

A model is a sophisticated, custom algorithm that Einstein Discovery generates based on a comprehensive, statistical understanding of past outcomes. Einstein Discovery uses models to predict future outcomes. A model accepts the values of one or more predictor variables as input and produces a predicted outcome as output, along with (optionally) top factors and improvements. In Package Manager, this type is listed as "Discovery Model".

You can also build models using a third-party modeling tool, and then import them into Salesforce using Model Manager in Analytics Studio.

**note:** Write operations for DiscoveryAIModel objects are generally not supported.

## Parent Type

This type extends [MetadataWithContent](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadatawithcontent.md) and inherits its fields.

## File Suffix and Directory Location

A DiscoveryAIModel is stored in the `discovery` folder. DiscoveryAIModels have two files:

- file with `.model` suffix contains the model's actual data
- file named `*ModelName*.model-meta.xml` suffix contains the model's metadata

Here is a sample `package.xml` file:

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Maximize_Sales</members>
        <name>DiscoveryAIModel</name>
    </types>
    <version>53.0</version>
</Package>
```

## Version

DiscoveryAIModels are available in API version 51.0 and later.

## Fields

### algorithmType

- **Type:** [DiscoveryAlgorithmType (enumeration of type string)](#discoveryalgorithmtype-type)
- **Required:** Yes
- **Description:** Algorithm that Einstein Discovery used to create the model associated with this story.

### classificationThreshold

- **Type:** double
- **Required:** No
- **Description:** Threshold value. Applies only to binary classification models. For regression models, this is null.

### description

- **Type:** string
- **Required:** No
- **Description:** Model description.

### label

- **Type:** string
- **Required:** Yes
- **Description:** Model label. If you package a model, this label appears in Package Manager.

### modelFields

- **Type:** [DiscoveryModelField[]](#discoverymodelfield-type)
- **Required:** No
- **Description:** One or more model fields (variables).

### modelRuntimeType

- **Type:** [DiscoveryModelRuntimeType (enumeration of type string)](#discoverymodelruntimetype-type)
- **Required:** Yes
- **Description:** Model run-time type.

### predictedField

- **Type:** string
- **Required:** Yes
- **Description:** Name of the field that is predicted.

### predictionType

- **Type:** [DiscoveryPredictionType (enumeration of type string)](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-discoverygoal.md#discoverypredictiontype-type)
- **Required:** Yes
- **Description:** Type of prediction. One of the following strings:
- **Possible values:**
  - **Regression**
  - **Classification**
  - **Unknown**

### sourceType

- **Type:** [DiscoveryModelSourceType (enumeration of type string)](#discoverymodelsourcetype-type)
- **Required:** Yes
- **Description:** Source type.

### status

- **Type:** [DiscoveryAIModelStatus (enumeration of type string)](#discoveryaimodelstatus-type)
- **Required:** Yes
- **Description:** Model status (enabled or disabled).

### trainingMetrics

- **Type:** string
- **Required:** No
- **Description:** JSON object that represents metrics about the model when it was trained.

### transformations

- **Type:** [DiscoveryModelTransform[]](#discoverymodeltransform-type)
- **Required:** No
- **Description:** One or more model transformations.

## DiscoveryAIModelStatus Type

Represents the status of the model (Enabled or Disabled).

## DiscoveryAIModelTransformationType Type

Represents the type of transformation to apply before making a prediction.

## DiscoveryAlgorithmType Type

Represents the algorithm that Einstein Discovery used to create the model.

## DiscoveryModelField Type

Represents a field (variable) in the model.

### Fields

#### isDisparateImpact

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the field is disparate impact (`true`) or not (`false`).

#### isSensitive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the field is sensitive (`true`) or not (`false`).

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Field label displayed in the UI.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Field name.

#### type

- **Type:** [DiscoveryModelFieldType (enumeration of type string)](#discoverymodelfieldtype-type)
- **Required:** Yes
- **Description:** Field type. Enumerated.

#### values

- **Type:** string[]
- **Required:** No
- **Description:** A list of field values.

## DiscoveryModelFieldType Type

Represents the data type of a model field.

## DiscoveryModelRuntimeType Type

Represents the model run-type.

## DiscoveryModelSourceType Type

Represents the source tool used to build the model: Discovery or an external tool (the model was uploaded into Salesforce).

## DiscoveryModelTransform Type

Represents a transformation in the model.

### Fields

#### config

- **Type:** string
- **Required:** No
- **Description:** The configuration for the transformation.

#### sourceFieldNames

- **Type:** string[]
- **Required:** No
- **Description:** A list of the source field names.

#### targetFieldNames

- **Type:** string[]
- **Required:** No
- **Description:** A list of the target field names.

#### type

- **Type:** [DiscoveryAIModelTransformationType (enumeration of type string)](#discoveryaimodeltransformationtype-type)
- **Required:** Yes
- **Description:** Type of transformation.

## Declarative Metadata Sample Definitions

Here is a sample DiscoveryAIModel:

```
<?xml version="1.0" encoding="UTF-8"?>
<DiscoveryAIModel xmlns="http://soap.sforce.com/2006/04/metadata" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
   <content xsi:nil="true"/>
   <algorithmType>Glm</algorithmType>
   <classificationThreshold>0.7383</classificationThreshold>
   <label>Maximize Tenure</label>
   <modelFields>
      <label>Field</label>
      <name>Field</name>
      <type>Text</type>
   </modelFields>
   <modelFields>
      <label>PTO</label>
      <name>PTO</name>
      <type>Number</type>
   </modelFields>
   <modelFields>
      <label>Level</label>
      <name>Level</name>
      <type>Text</type>
   </modelFields>
   <modelFields>
      <label>Salary</label>
      <name>Salary</name>
      <type>Number</type>
   </modelFields>
   <modelFields>
      <label>Tenure</label>
      <name>Tenure</name>
      <type>Number</type>
   </modelFields>
   <modelRuntimeType>Discovery</modelRuntimeType>
   <predictedField>Tenure</predictedField>
   <predictionType>Classification</predictionType>
   <sourceType>Discovery</sourceType>
   <status>Enabled</status>
</DiscoveryAIModel>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

