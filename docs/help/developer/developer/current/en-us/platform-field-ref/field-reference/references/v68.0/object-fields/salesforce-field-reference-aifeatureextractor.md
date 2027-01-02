---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85379a50b836da5b29d8688145a121981cbd9bcd07d333b3ec7a0133e8fb6dfe
title: AIFeatureExtractor
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-aifeatureextractor.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-aifeatureextractor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e034bfce2d99c9079231a4e01e695bd2b3732f6e7fa6f691f50f43421b84950
products:
  - Salesforce Platform
---

# AIFeatureExtractor

Represents information about the feature extractor that’s used to extract the input data required for making predictions.

For more information, see AIFeatureExtractor in the *Industries Common Resources Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AiUsecaseModelId`|AI Usecase Model ID|reference| |18| | |
|`BatchInputSourceIdentifier`|Batch Input Source Identifier|string| |255| | |
|`ClassName`|Class Name|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`FeatureInputType`|Feature Input Type|picklist| |255| | |
|`Id`|AI Feature Extractor ID|id| |18| | |
|`InputContext`|Input Context|textarea| |131072| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |255| | |

