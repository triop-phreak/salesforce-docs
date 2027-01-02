---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 457def4e1b5fe8974c83e445be20dccacc8d3a3dc1f70262d6556dfc27d194cb
title: DataCleanRoomHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-datacleanroomhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-datacleanroomhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df8909cc118b150ccafc3d0f32c52a8707df77aa3c3f69d107c462b99ee47cb3
products:
  - Salesforce Platform
---

# DataCleanRoomHistory

History for tracked fields of DataCleanRoom.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataCleanRoomId`|Clean Room ID|reference| |18| | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Clean Room ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

