---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22f2072fb8d30b7abda771b6959babf91491f7c2e5b729fe376a1f3f68780723
title: Manage Appointment Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/actions-obj-manage-appointment.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-manage-appointment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5f65d8860be541dee15fc8ef7b4dbf64ca36268c7872e563c8b157e0f1bb4b6
products:
  - Health
---

# Manage Appointment Action

Reschedules an existing appointment for a patient to a new date and time, keeping all other appointment details unchanged. Returns the appointment ID and status.

This action is available in Health Cloud.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/manageAppointment`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`appointmentId`|String|Required.<br/>The ID of the appointment to reschedule.|
|`startDate`|String|Required.<br/>The new start date and time of the appointment, as an ISO-8601 date-time.|
|`endDate`|String|Required.<br/>The new end date and time of the appointment, as an ISO-8601 date-time.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`isSuccess`|Boolean|Indicates whether the appointment was successfully modified (`true`) or not (`false`).|
|`appointmentStatus`|String|The status of the modified appointment.|
|`errorMessages`|Array|Any issues found while modifying the appointment. This action uses the same error codes and messages as the Update Appointment IAM API.|

## Example

**POST**

This sample request is for the Manage Appointment action.


```nolang
{
    "inputs": [
        {
            "appointmentId": "08pxx000000Axq6xxC",
            "startDate": "2027-02-11T18:00:00.000Z",
            "endDate": "2027-02-11T18:30:00.000Z"
        }
    ]
}
```

This sample response is for a successful call.


```nolang
[
    {
        "actionName": "manageAppointment",
        "errors": null,
        "isSuccess": true,
        "outputValues": {
            "isSuccess": true,
            "appointmentStatus": "Scheduled",
            "errorMessages": []
        }
    }
]
```
