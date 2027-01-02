---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2fb320cd0309de403ad35156efcccf8ab5750028380dfd471577acdb1fc70c29
title: WorkItemEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-workitemevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-workitemevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87dbe720c29d3689d27732205edf66759048d29ed5bf3a33e755da86f69507ff
products:
  - Salesforce Platform
---

# WorkItemEvent

Represents real-time notifications for work item status changes in a DevOps Center project. This object is available in API version 66.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [WorkItemEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_workitemevent.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventUuid`|Event UUID|string| |36| | |
|`NewStatus`|New Status|string| |80| | |
|`OldStatus`|Old Status|string| |80| | |
|`Project`|Project|string| |18| | |
|`ReplayId`|Replay ID|string| |1000| | |
|`WorkItemName`|Work Item Name|string| |255| | |

