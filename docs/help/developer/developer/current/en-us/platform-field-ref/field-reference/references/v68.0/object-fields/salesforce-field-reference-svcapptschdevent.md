---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 666f5c6d59167f0fe0f738e6aaa6daa8842d8f350e9ee62f4b6fe730f3d5c8cf
title: SvcApptSchdEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-svcapptschdevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-svcapptschdevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2fdb812812c1f1b073dc1957df492a81a7370207044b1864887fe9406ba2e848
products:
  - Salesforce Platform
---

# SvcApptSchdEvent

Represents the service appointment event. This object is included in a streamed notification received on the channels for the parent platform events. You can’t subscribe to the SvcApptSchdEvent channel directly. This object is available in API version 50.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see SvcApptSchdEvent in the *Platform Events Developer Guide* and *Salesforce Scheduler Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdditionalInformation`|Additional Information|string| |80| | |
|`Address`|Address|string| |255| | |
|`AppointmentSchedulingPolicy`|Appointment Scheduling Policy ID|string| |30| | |
|`AppointmentType`|Appointment Type|string| |30| | |
|`ChangedFields`|Changed Fields|complexvalue| | | | |
|`Comments`|Comment|string| |80| | |
|`ContactId`|Contact ID|string| |30| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |32000| | |
|`DurationInMinutes`|Duration in Minutes|double| | |18|0|
|`Email`|Email|string| |30| | |
|`EventUuid`|Event UUID|string| |36| | |
|`ParentRecordId`|Parent Record ID|string| |30| | |
|`Phone`|Phone|string| |30| | |
|`ScheduledEndTime`|Scheduled End|datetime| | | | |
|`ScheduledStartTime`|Scheduled Start|datetime| | | | |
|`ServiceAppointmentId`|Service Appointment ID|string| |30| | |
|`ServiceTerritoryId`|Territory ID|string| |30| | |
|`Status`|Status|string| |30| | |
|`StatusCategory`|Status Category|string| |30| | |
|`Subject`|Subject|string| |80| | |
|`WorkTypeBlockTimeAfterAppointment`|Work Type Post-Appointment Time Buffer|int|9| | | |
|`WorkTypeBlockTimeAfterUnit`|Work Type Post-Appointment Time Buffer Unit|string| |30| | |
|`WorkTypeBlockTimeBeforeAppointment`|Work Type Pre-Appointment Time Buffer|int|9| | | |
|`WorkTypeBlockTimeBeforeUnit`|Work Type Pre-Appointment Time Buffer Unit|string| |30| | |
|`WorkTypeId`|Work Type ID|string| |30| | |

