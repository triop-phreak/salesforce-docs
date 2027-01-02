---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01c0722aff3fedb7ac59b4f3426932e56f6b1f5114b59a75ec8a17eea829c53f
title: MLModel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-mlmodel.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-mlmodel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a44b5f24be0263fa5a01a8658d29deb5421ae908ace8fc13f39e3866417d8699
products:
  - Salesforce Platform
---

# MLModel

Represents an AI model that can be used in Einstein Prediction Builder, Einstein Recommendation Builder, and other Einstein features. This object is available in API version 53.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [MLModel](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_mlmodel.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApprovalStatus`|Approval Status|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Dataset`|Dataset Id|string| |80| | |
|`Id`|ML Model ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ModelType`|Model Type|picklist| |255| | |
|`Name`|Name|string| |255| | |
|`PredictionDefinitionId`|ML Prediction Definition ID|reference| |18| | |
|`RecommendationDefinitionId`|ML Recommendation Definition ID|reference| |18| | |
|`ScoringStatus`|Scoring Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TrainingEndTime`|Training End Time|datetime| | | | |
|`TrainingStartTime`|Training Start Time|datetime| | | | |

