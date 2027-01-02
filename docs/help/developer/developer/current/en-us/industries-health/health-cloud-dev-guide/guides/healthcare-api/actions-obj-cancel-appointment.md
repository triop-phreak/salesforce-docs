---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c908a163005aaa8269f9f845e65c0f033e0c1bc999d7f12bc753765d0da8b566
title: Cancel Appointment Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/actions-obj-cancel-appointment.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-cancel-appointment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 661bace82a9e10cb0c27500d671f69f4b745659ad4973aa41c545c3fde6beae1
products:
  - Health
---

# Cancel Appointment Action

Cancel an existing appointment.

This action is available in API version 65.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/connect/health/appointment-management/appointment/{id}`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: PATCH

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`cancellationReason`|String|Reason for the cancellation.|
|`comment`|String|Additional notes or comments for the cancellation.|
|`id`|String|Required<br/>Unique identifier of the appointment to update. This is part of the request URL.|
|`status`|String|Required<br/>New status for the appointment. Must be a valid cancellation status such as _Cancelled_.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`errorMessages`|Array|A list of errors, if any occurred.|
|`id`|String|The id of the Appointment.|
|`isSuccess`|Boolean|Indicates whether the appointment was cancelled successfully or not.|
|`status`|String|The status of the Appointment, like Scheduled, Rejected.|

## Usage

**PATCH**

This sample request is for the Cancel Appointment action.


```nolang
{
    "id": "08xxG000000Axx6YAC",
    "status": "Cancelled",
    "cancellationReason": "Patient requested cancellation.",
    "comment": "Patient will call back to reschedule."
}
```

This sample response is for the Cancel Appointment action.


```nolang
{
    "id": "08pxx000000Axx6YAC",
    "isSuccess": true,
    "status": "Cancelled",
    "errorMessages": []
}
```

