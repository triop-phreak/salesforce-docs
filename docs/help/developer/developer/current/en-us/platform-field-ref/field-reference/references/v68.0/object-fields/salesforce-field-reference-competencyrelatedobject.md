---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 24a6e30692347041a8a330b1f565a463e1246b3251e95d0e39eccf5c730bccab
title: CompetencyRelatedObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-competencyrelatedobject.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-competencyrelatedobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7444a792bbf24f10ece4d9d1c514ddc5a8d022f0fd88e9ac17243ad0a18890a9
products:
  - Salesforce Platform
---

# CompetencyRelatedObject

Represents a junction between competency and another object. This object is available in API version 64.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CompetencyRelatedObject in the *Education Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CompetencyId`|Competency ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Competency Related Object ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`RelatedToId`|Related To ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## CompetencyRelatedObjectHistory

History for tracked fields of CompetencyRelatedObject.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CompetencyRelatedObjectId`|Competency Related Object ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Competency Related Object History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

