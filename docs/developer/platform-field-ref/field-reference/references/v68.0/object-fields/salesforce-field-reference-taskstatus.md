---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1436de67c4a1495a7b7bfe139a9c584a5897d27f9989aea88d4e00c0cb4170b7
title: TaskStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-taskstatus.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-taskstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 401faabc0a353ee685b15101781259a927f33c3521415d592cd661f5febecb61
products:
  - Salesforce Platform
---

# TaskStatus

Represents the status of a task, such as Not Started, Completed, or Closed.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [TaskStatus](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_taskstatus.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApiName`|API Name|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Task Status Value ID|id| |18| | |
|`IsClosed`|Is Closed|boolean| | | | |
|`IsDefault`|Is Default|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Master Label|string| |255| | |
|`SortOrder`|Sort Order|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

