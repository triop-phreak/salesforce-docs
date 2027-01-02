---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f1d0352e40f2cbdd0f30973aaae54506d5e8add7ff19a65b3f3191a50389e27
title: MLPredictionDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-mlpredictiondefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-mlpredictiondefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ce7ea4e98a04d417ff4ee834e6eac569caea3dce90468bdb57b8de8ac453a64
products:
  - Salesforce Platform
---

# MLPredictionDefinition

Represents a prediction definition that specifies details about the prediction. This object is available in API version 50.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [MLPredictionDefinition](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_mlpredictiondefinition.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApplicationId`|AI Application ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|ML Prediction Definition ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`PredictionField`|Prediction Field ID|string| |255| | |
|`PushbackField`|Pushback Field ID|string| |255| | |
|`Status`|ML Prediction Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|ML Prediction Type|picklist| |255| | |

