---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 111993c84453270a83f9ca00111c97de4abb99f027c6ca83ab1ce5d39175d067
title: AppointmentScheduleLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-appointmentschedulelog.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-appointmentschedulelog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01d005a4c69392c6ee1e4f864d9353631ae3d9ff2a6b7ee789b9f2e4c7ecde29
products:
  - Salesforce Platform
---

# AppointmentScheduleLog

Stores service appointments of each service Resource. This object is used to calculate the utilization of a service resource for the AppointmentScheduleAggr object. This object is available in API version 52.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AppointmentScheduleLog](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_appointmentschedulelog.htm) in the *Object Reference for the Salesforce Platform* and *Salesforce Scheduler Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AppointmentDate`|Appointment Date|date| | | | |
|`AppointmentScheduleAggrId`|Appointment Schedule Aggregate ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Appointment Schedule Log ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsUsedForResourceUtilization`|Used for Resource Utilization|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`ResourceUtilization`|Resource Utilization|double| | |18|2|
|`ServiceResourceId`|Resource ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UsageType`|Usage Type|picklist| |255| | |

