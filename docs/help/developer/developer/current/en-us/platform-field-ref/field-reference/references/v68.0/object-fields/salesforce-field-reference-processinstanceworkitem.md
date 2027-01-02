---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 41571455b621be5514aba13052e9f2250abbca3213abab79853abc9f78450836
title: ProcessInstanceWorkitem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-processinstanceworkitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-processinstanceworkitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16dc6b0f3da9f2a125df6db91027fc14b020898c97bc336a08908e4de9702bf9
products:
  - Salesforce Platform
---

# ProcessInstanceWorkitem

Represents a user’s pending approval request.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ProcessInstanceWorkitem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_processinstanceworkitem.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActorId`|Actor ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ElapsedTimeInDays`|Elapsed Time in Days|double| | |7|3|
|`ElapsedTimeInHours`|Elapsed Time in Hours|double| | |7|2|
|`ElapsedTimeInMinutes`|Elapsed Time in Minutes|double| | |8|0|
|`Id`|Process Instance Workitem ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`OriginalActorId`|Original Actor ID|reference| |18| | |
|`ProcessInstanceId`|Process Instance ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

