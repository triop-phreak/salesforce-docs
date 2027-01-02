---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f083331c24bd0baab94006bada2a2077bea8c48b7d4abb668ccd55593a47846
title: AsgnRsrcApptSchdEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-asgnrsrcapptschdevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-asgnrsrcapptschdevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 96068b3bda0d00a8fba0beeaae873b13c748c17a3240991287399c97275356ef
products:
  - Salesforce Platform
---

# AsgnRsrcApptSchdEvent

Represents the assigned resources that are part of various platform events. This object is included in a streamed notification received on the channels for the parent platform events. You can’t subscribe to the AsgnRsrcApptSchdEvent channel directly. This object is available in API version 50.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see AsgnRsrcApptSchdEvent in the *Platform Events Developer Guide* and *Salesforce Scheduler Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssignedResourceId`|Assigned Resource ID|string| |30| | |
|`ChangedFields`|Changed Fields|complexvalue| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventUuid`|Event UUID|string| |36| | |
|`ExtlCalendarEventIdentifier`|External Calendar Event Identifier|textarea| |32000| | |
|`IsPrimaryResource`|Primary Resource|boolean| | | | |
|`IsRequiredResource`|Required Resource|boolean| | | | |
|`ServiceResourceId`|Service Resource ID|string| |30| | |
|`ServiceResourceUserEmail`|Service Resource User Email|string| |80| | |
|`ServiceResourceUserId`|Service Resource User ID|string| |30| | |
|`ServiceResourceUserName`|Service Resource User Name|string| |80| | |

