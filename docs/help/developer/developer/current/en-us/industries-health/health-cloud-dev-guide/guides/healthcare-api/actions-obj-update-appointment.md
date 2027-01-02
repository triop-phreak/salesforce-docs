---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7cbd09ed565b8a7e9973c7cc84ec368299f2ff00792fcaa45f336c3157394474
title: Update Appointment Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/actions-obj-update-appointment.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-update-appointment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e843e33275339656004d1a62ed3933a7089d0634fe52d7612adb8a17ee77600
products:
  - Health
---

# Update Appointment Action

Update an existing appointment.

This action is available in API version 65.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/connect/health/appointment-management/appointment/{id}`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: PUT

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`appointmentTypes`|Array|Type of appointment, such as `Follow-up`.<br/>Required, if none of the `workTypeId`, `serviceTypes`, or `serviceCategories` are provided.|
|`channelId`|String|Engagement channel associated with the appointment.<br/>Required, if an engagement channel is configured for a visit type.|
|`comment`|String|Notes associated with the appointment. The maximum length is 256 characters.|
|`description`|String|Description of the appointment.|
|`endDate`|String|End time of the appointment.|
|`id`|String|Required<br/>The unique identifier of the appointment to update. This is part of the request URL.|
|`participants`|Array|List of participants involved in the appointment.<br/>For single resource appointment, include either a Device (asset) or a Provider. For multi-resource appointment, include both.|
|`serviceCategories`|Array|List of service categories performed during the appointment.<br/>Required, if none of the `workTypeId`, `serviceTypes`, or `appointmentType` are provided.|
|`serviceTypes`|Array|A list of specific services to be performed during this appointment.<br/>Required, if none of the `workTypeId`, `appointmentType`, or `serviceCategories` are provided.|
|`slots`|Array|A list of references to the slots that this appointment is filling.<br/>**Required**: Required, if the appointment is being booked for an external resource.|
|`sourceSystem`|String|Required, if `workTypeId` is not provided.<br/>External system defined in Salesforce, such as _cerner_.|
|`specialties`|Array|A list of the specialties of a practitioner that would be required to perform the service requested in this appointment.|
|`startDate`|String|Start time of the appointment.|
|`timeZone`|String|Timezone in which the appointment is booked.|
|`workTypeId`|String|Visit type associated with the appointment.<br/>Required, if none of the `appointmentType`, `serviceTypes`, or `serviceCategories` are provided.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`id`|String|ID of the appointment.|
|`isSuccess`|Boolean|Indicates whether the appointment was updated successfully (`true`) or not (`false`).|
|`status`|String|Status of the appointment, such as `Scheduled` or `Rejected`.|
|`errorMessages`|Array|List of errors, if any.|

## Example

**PUT**

This sample request is for the Update Appointment action.


```nolang
{
  "inputs": [
    {
      "id": "08pxx000000Axq6xxC",
      "workTypeId": "08qxx000000Axq6xxC",
      "channelId": "0eFSG000000NNOV2A0",
      "description": "Discussion",
      "startDate": "2025-07-21T18:00:00.000Z",
      "endDate": "2025-07-21T18:30:00.000Z",
      "comment": "Payload for the internal salesforce system",
      "participants": [
        {
          "reference": "Patient/001xx000012udqQxxQ"
        },
        {
          "reference": "Practitioner/0bSxx0000005JoaxxE",
          "isReferenceRequired": true
        },
        {
          "reference": "Facility/001xx000012udqhxxA"
        }
      ]
    }
  ]
}
```

This sample response is for the Update Appointment action.


```nolang
[
  {
    "id": "08pxx000000Axq6xxC",
    "isSuccess": true,
    "status": "Scheduled",
    "errorMessages": []
  }
]
```

