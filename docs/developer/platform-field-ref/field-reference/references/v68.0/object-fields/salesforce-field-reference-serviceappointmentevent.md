---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e781f186b75e95a2f8e14eeca8864749d09910f253c9fa3c3c08f38e43cf841
title: ServiceAppointmentEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-serviceappointmentevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-serviceappointmentevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d193a390b9f6eeab31b265ac2cd3480e4793a474d46efbb535b3b121f3d477ce
products:
  - Salesforce Platform
---

# ServiceAppointmentEvent

Notifies subscribers of the service appointment details that are generated from the event platform. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ServiceAppointmentEvent in the *Platform Events Developer Guide* and *Salesforce Scheduler Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AsgnRsrcApptSchdDtlEvent`|Assigned Resource Appointment Scheduling Event ID|complexvalue| | | | |
|`ChangeType`|Change Type|string| |6| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventUuid`|Event UUID|string| |36| | |
|`ReplayId`|Replay ID|string| |1000| | |
|`ServiceApptSchduleEvent`|Service Appointment Scheduling Event ID|complexvalue| | | | |

