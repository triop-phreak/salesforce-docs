---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a883ea87832fd95eab2a6d5e8f7e04aa0439a37467227258dda40efd5379f3d
title: AIUsecaseFieldMapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-aiusecasefieldmapping.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-aiusecasefieldmapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e90f6c0736ec159ffa4d674ec376dbe570bd80f1d2995b2b805907d7e92e08f
products:
  - Salesforce Platform
---

# AIUsecaseFieldMapping

Represents information about the field mapping that’s used to save extracted features, prediction scores, insights about the predictions, and suggestions to improve the prediction scores.

For more information, see AIUsecaseFieldMapping in the *Industries Common Resources Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AiUsecaseDefinitionId`|AI Usecase Definition ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|AI Usecase Field Mapping ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MappedFieldName`|Mapped Field Name|string| |255| | |
|`MappedFieldType`|Mapped Field Type|picklist| |255| | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`ResponseFieldName`|Response Field Name|string| |255| | |
|`ResponseObject`|Response Object|string| |255| | |
|`SequenceNumber`|Sequence Number|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

