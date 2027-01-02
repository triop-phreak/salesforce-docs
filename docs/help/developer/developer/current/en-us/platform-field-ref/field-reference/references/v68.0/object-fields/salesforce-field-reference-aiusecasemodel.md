---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23b7f163b30673627f52bf4ec598a9d42346e131a78f9967cb143464583d5696
title: AIUsecaseModel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-aiusecasemodel.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-aiusecasemodel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1d2d7d649e2dc7c47a6148fa2ad2b55d9f1283469796b87ac8506fc4edc8e74
products:
  - Salesforce Platform
---

# AIUsecaseModel

Represents information about the machine learning models that generate predictions for your use case.

For more information, see AIUsecaseModel in the *Industries Common Resources Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AiFeatureExtractorId`|AI Feature Extractor ID|reference| |18| | |
|`AiUsecaseDefinitionId`|AI Usecase Definition ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|AI Usecase Model ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`PredictionDefinition`|Prediction Definition|string| |255| | |
|`PredictionPlatform`|Prediction Platform|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

