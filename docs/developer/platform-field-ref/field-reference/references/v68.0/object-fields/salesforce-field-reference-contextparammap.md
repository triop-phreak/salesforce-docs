---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e86347946174b1d2264c744c705df50890a12124865e4433c3c39fb8990a9d76
title: ContextParamMap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-contextparammap.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-contextparammap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f5bfb776964fef9e3df3bb931a3fcab4e90e00d294956dbd3766673759869c6
products:
  - Salesforce Platform
---

# ContextParamMap

Represents optional context data for a Conversation or a ConversationParticipant. This object is available in API version 57.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ContextParamMap](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contextparammap.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContextEntityId`|Context Entity ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Context Param Map ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MapKey`|Map Key|string| |255| | |
|`MapValue`|Map Value|string| |1333| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

