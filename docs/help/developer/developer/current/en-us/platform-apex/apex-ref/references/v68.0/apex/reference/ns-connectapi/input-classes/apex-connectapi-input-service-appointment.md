---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94e8ab5429df120ae33595f1e40b743acb7462bd8e8f4f5798b15b188f2b3fcc
title: ConnectApi.ServiceAppointmentInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-service-appointment.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-service-appointment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c919def13cf0c01975cab91d4ac976d0c8b8e8450670ab22f179322945851c00
products:
  - Salesforce Platform
---

# ConnectApi.ServiceAppointmentInput

Contains information about the service appointment.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`additionalInformation`|String|Additional details about the service appointment.|Optional|53.0|
|`appointmentMode`|[ConnectApi.SvcApptModeEnum](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md)|Mode of the service appointment.<ul><li>`Group`— Service appointment mode is Group.</li><li>`Regular`— Default mode of service appointment.</li></ul>|Optional|60.0|
|`appointmentType`|String|Type of the appointment.|Optional|53.0|
|`attendeeLimit`|Integer|Maximum number of customers that’s allowed to attend the service appointment.|Required if the appointment mode is Group.|60.0|
|`city`|String|Name of the city.|Optional|53.0|
|`comments`|String|Comments about the appointment.|Optional|53.0|
|`contactId`|String|ID of the contact associated with the parent record.|Optional|53.0|
|`country`|String|Name of the country.|Optional|53.0|
|`description`|String|Description of the appointment.|Optional|53.0|
|`engagementChannelTypeId`|String|ID of the engagement channel type to associate with the appointment.<br/>You can use engagement channel type only if:<br/><ul><li>**Schedule Appointments Using Engagement Channels** is enabled in Salesforce Scheduler Settings in your Salesforce org.</li><li>Shifts are defined in the scheduling policy. For more information on setting up shifts in the scheduling policy, see [Define Shift Rules in Scheduling Policy](https://help.salesforce.com/s/articleView?id=platform.ls_use_shifts_to_determine_time_slots.htm&type=5). Engagement channel types are not supported with operating hours rules in the scheduling policy.</li></ul>|Optional|56.0|
|`extendedFields`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.ExtendedFieldInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-extended-field.md)>|Values to add to any of the fields, including custom fields.|Optional|53.0|
|`parentRecordId`|String|ID of the parent record associated with the account.|Required if `lead` isn’t provided.|53.0|
|`postalCode`|String|Postal code of the city.|Optional|53.0|
|`schedEndTime`|Datetime|Time at which the appointment is scheduled to end.|Optional|53.0|
|`schedStartTime`|Datetime|Time at which the appointment is scheduled to start.|Optional|53.0|
|`serviceTerritoryId`|String|ID of the service territory associated with the service appointment.|Optional|53.0|
|`state`|String|Name of the state.|Optional|53.0|
|`street`|String|Name of the street.|Optional|53.0|
|`subject`|String|Short phrase describing the appointment.|Optional|53.0|
|`workTypeId`|String|ID of the work type associated with the service appointment. If specified, it is added to the service appointment record.|Optional|53.0|

