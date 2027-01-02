---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ed40874b6be00ed61852c14f9745b8a9d36ee663b30ac5df311562d8df62f80
title: CollaborationRoom
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-collaborationroom.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-collaborationroom.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d94d6cbeb802c9399f6cbb811f489ff2e1c83ceb135c091bf7052f70ff8adc1
products:
  - Salesforce Platform
---

# CollaborationRoom

Represents a collaboration room, which links Salesforce to a Slack channel used by applications with specific use cases, such as swarming or reporting. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CollaborationRoom](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_collaborationroom.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Collaboration Room ID|id| |18| | |
|`IsArchived`|Is archived|boolean| | | | |
|`IsAutoJoin`|Is auto-join|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsExternal`|Is external|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Room Name|string| |255| | |
|`PlatformKey`|Room ID|string| |254| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TeamKey`|Team ID|string| |254| | |

