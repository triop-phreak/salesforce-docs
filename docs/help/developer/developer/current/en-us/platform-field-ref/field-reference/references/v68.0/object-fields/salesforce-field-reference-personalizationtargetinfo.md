---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53531dbf57ba5454ddaa92fe47610e8703314d0fcebf72e36f89e024aed8f4f7
title: PersonalizationTargetInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-personalizationtargetinfo.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-personalizationtargetinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20d8794764c30567c570989e448f83a27abf72d9ebe69e79bc41c24aa394364a
products:
  - Salesforce Platform
---

# PersonalizationTargetInfo

Represents a target for an audience. This object is available in API version 47.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PersonalizationTargetInfo](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_personalizationtargetinfo.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContainerId`|Container ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DraftRowId`|Personalization Target Info ID|reference| |18| | |
|`GroupName`|Group Name|string| |255| | |
|`Id`|Personalization Target Info ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`PublishStatus`|Publish Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetType`|Target Type|picklist| |255| | |
|`TargetValue`|Target Value|string| |255| | |

