---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ebd0f8bbeb04748f6c96143752ebce70a96a406dccd4e0d9d1268a203e9a988
title: Slot Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-slot-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-slot-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4916e6642c7eab4c7114352acecbc932c0033f15b6dae094d7628680c01e82e0
products:
  - Life Sciences
---

# Slot Input

Input representation of an appointment slot.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additionalInformation`|String|Additional information about the appointment slot to be booked.|Optional|60.0|
|`appointmentType`|String|ID of the Service Appointment record’s appointment type.|Optional|60.0|
|`city`|String|Name of the city in which the appointment slot must be booked.|Optional|60.0|
|`comments`|String|Appointment slot comments.|Optional|60.0|
|`contactId`|String|ID of the contact for whom the appointment slot must be booked.|Optional|60.0|
|`country`|String|Name of the country in which the appointment slot must be booked.|Optional|60.0|
|`description`|String|Description for the appointment slot.|Optional|60.0|
|`postalCode`|String|Postal code of the city in which the appointment slot must be booked.|Optional|60.0|
|`schedEndTime`|String|Appointment end time.|Required|60.0|
|`schedStartTime`|String|Appointment start time.|Required|60.0|
|`serviceAppointmentId`|String|ID of the Service Appointment record associated with the appointment slot.|Optional|60.0|
|`serviceResourceId`|String|ID of the Service Resource record associated with the appointment slot.|Required|60.0|
|`serviceTerritoryId`|String|ID of the service territory in which the appointment slot must be booked.|Required|60.0|
|`state`|String|Name of the state in which the appointment slot must be booked.|Optional|60.0|
|`status`|String|Status of the appointment slot. Possible values are the enum values configured for the status field of the Service Appointment object on the Salesforce Scheduler.|Required|60.0|
|`street`|String|Name of the street in which the appointment slot must be booked.|Optional|60.0|
|`subject`|String|Subject for the appointment slot.|Optional|60.0|
|`workTypeId`|String|ID of the work type for which the appointment slot must be booked.|Required|60.0|

