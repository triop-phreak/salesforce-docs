---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ce0ba076559635f16e7f15b95ae036aac47d32b360052629f07cf6190561e8d
title: Update Appointment (PUT)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/resources/connect-resources-appointment-management-update-appointment.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resources-appointment-management-update-appointment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9df2091e2ea16fe59b5ce7f9696243549359f1eb947e00c982c037cb70848095
products:
  - Health
---

# Update Appointment (PUT)

Update an appointment.

## Resource


```nolang
/connect/health/appointment-management/appointment/{appointmentId}
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/health/appointment-management/​appointment/​08pxx0000004KxxAAE
```

## HTTP Methods

PUT

## Request Body for PUT (LS)


```json
{
  "workTypeId": "08qxx0000004C97AAE",
  "id": "08pxx0000004KGG", -- id of the appointment to
  "channelId": "0eFxx0000000001EAA",
  "startDate": "2025-09-20T00:15:00Z",
  "endDate": "2025-09-20T00:45:00Z",
  "timeZone": "America/Indiana/Indianapolis",
  "comment": "Payload for the internal salesforce system to book a provider.",
  "participants": [
    {
      "reference": "Patient/001xx000003GYimAAG"
    },
    {  
        "reference": "Practitioner/0bSxx000000000AEAQ",
        "isReferenceRequired": true
    },
    {
        "reference": "Facility/001xx000003GYj3AAG"
    }
  ]
}

```

## Request Body for PUT (External EHR System)


```json
{
  "startDate": "2026-12-10T09:00:00Z",
  "endDate": "2026-12-10T11:00:00Z",
  "workTypeId": "08qxx0000004C97AAE",
  "channelId": "0eFxx0000000001EAA",
  "id": "08pxx0000004KGG", -- id of the appointment to
  "sourceSystem": "cerner",
  "comment": "Update the current appointment with new date",
  "appointmentTypes": [
	"FOLLOWUP"
  ],
  "serviceCategories": [
    "serviceCategoryCode1",
    "serviceCategoryCode2"
  ],
  "serviceTypes": [
    "serviceTypeCode1",
    "serviceTypeCode2"
  ],
  "specialties": [
    "specialityCode"
  ],
  "slots": [
    {
      "id": "24477854-21304876-62852027-2",
      "reference": "<healthcarePractitionerId>" - matches with the reference of practitioner within participants
    }
  ],
  "participants": [
    {
      "reference": "Patient/<patientId>"
    },
    {
      "reference": "Facility/<facilityId>"
    },
    {
      "reference": "Practitioner/<healthcarePractitionerId>",
      "isReferenceRequired": true
    }
  ]
}  
```

## Request Parameters for PUT

|Parameter Name|Type|Description|Required or Optional|Available version|
|--------------|----|-----------|--------------------|-----------------|
|`appointmentTypes`|Array|Type of appointment, such as `Follow up`.|Required, if none of the following are provided:<ul><li>`workTypeId`</li><li>`serviceTypes`</li><li>`serviceCategories`</li></ul>|65.0|
|`channelId`|String|Engagement channel associated with the appointment, such as `In person` or `video`.|Required if an engagement channel is configured for a visit type.|65.0|
|`comment​`|String|Additional text to aid in facilitating the appointment.|Optional|65.0|
|`endDate`|String|End time of the appointment.|Required|65.0|
|`id`|String|ID of the appointment.|Required|65.0|
|`participants`|Array|List of participants involved in the appointment. Patient and Facility are required. For single resource appointment, include either a `Device` (asset) or `Provider` or both for multi-resource appointment.|Required|65.0|
|`serviceCategories`|Array|List of categories of service to include.|Required, if none of the following are provided:<ul><li>`workTypeId`</li><li>`serviceTypes`</li><li>`appointmentType`</li></ul>|65.0|
|`serviceTypes`|Array|List of specific services to include.|Required, if none of the following are provided:<ul><li>`workTypeId`</li><li>`serviceCategories`</li><li>`appointmentType`</li></ul>|65.0|
|`slots`|Array|List of references to the slots the appointment is filling.|Required, if the appointment is for an external resource.|65.0|
|`sourceSystem`|String|External system defined in Salesforce, such as _cerner_ .|Required, if `workTypeId` is not provided but one of `appointmentType`, `serviceTypes`, or `serviceCategories` is.|65.0|
|`specialties`|Array|List of the specialties of a practitioner required for the service.|Optional|65.0|
|`startDate`|String|Start time of the appointment.|Required|65.0|
|`timeZone`|String|Timezone in which the appointment is updated.|Optional|65.0|
|`workTypeId`|String|Visit type associated with the appointment.|Required, if none of the following are provided:<ul><li>`appointmentType`</li><li>`serviceTypes`</li><li>`serviceCategories`</li></ul>|65.0|

## Response Body for PUT

[Update Appointment Output](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/responses/connect-responses-appointment-management.md)

