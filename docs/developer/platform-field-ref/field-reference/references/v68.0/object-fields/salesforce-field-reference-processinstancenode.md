---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e4c1fbd5fbe5d328baac219cf7db2a409c3a19e5f5161827a2d6b8463b6d220
title: ProcessInstanceNode
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-processinstancenode.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-processinstancenode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a3c58a6efb7fdfe070acdd032dc05c0d853bda88061d5f97630b900ef0226bc
products:
  - Salesforce Platform
---

# ProcessInstanceNode

Represents a step in an instance of an approval process. Compare to ProcessNode, which describes the step in a process definition. Use this object to retrieve approval history.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ProcessInstanceNode](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_processinstancenode.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CompletedDate`|Completed Date|datetime| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ElapsedTimeInDays`|Elapsed Time in Days|double| | |7|3|
|`ElapsedTimeInHours`|Elapsed Time in Hours|double| | |7|2|
|`ElapsedTimeInMinutes`|Elapsed Time in Minutes|double| | |8|0|
|`Id`|Process Instance Node ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastActorId`|User ID|reference| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`NodeStatus`|Node Status|picklist| |255| | |
|`ProcessInstanceId`|Process Instance ID|reference| |18| | |
|`ProcessNodeId`|Process Node ID|reference| |18| | |
|`ProcessNodeName`|Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

