---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8477585e9314f2b20fd857887a3642df2f387b1d324b552b9d82709ea1235bae
title: AppointmentSchedulingEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-appointmentschedulingevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-appointmentschedulingevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d9f812092537cb36dbde2a0539e15c718e91b6b5de4c705d8c2e149cc33ba5c8
products:
  - Salesforce Platform
---

# AppointmentSchedulingEvent

Notifies subscribers when an appointment schedule is added, updated, or deleted. This object is available in API version 50.0 and later.

## Supported Calls

`describeSObjects()`

## Special Access Rules

AppointmentSchedulingEvent is available as part of Salesforce Scheduler.

## Supported Subscribers

|Subscriber|Supported?|
|----------|----------|
|Apex Triggers|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Flows| |
|Processes| |
|Pub/Sub API|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Streaming API (CometD)|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|

## Subscription Channel

`/event/AppointmentSchedulingEvent`

## Event Delivery Allocation Enforced

Yes

## Fields

### `AssignedResourceFields`

**Type:** [AsgnRsrcApptSchdEvent](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-asgnrsrcapptschdevent.md)[]

**Properties:** Nillable

**Description:** The assigned resources associated with the appointment.

### `ChangeType`

**Type:** string

**Properties:** Nillable

**Description:** The operation that caused the change. For example: CREATE, UPDATE, DELETE.

### `CorrelationId`

**Type:** string

**Properties:** Nillable

**Description:** The universally unique identifier (UUID) that correlates the appointment with the platform event.

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message. This field is available in API version 52.0 and later.

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### `ServiceAppointmentFields`

**Type:** [SvcApptSchdEvent](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-svcapptschdevent.md)[]

**Properties:** Nillable

**Description:** The service appointments associated with the appointment.

## Example

This example event message is for a new appointment with two assigned resources.

```nolang
{
  "schema": "Zog7FKcPWV9DeEIEVHsoug",
  "payload": {
    "CreatedById": "005xx000001X7dlAAC",
    "ChangeType": "CREATE",
    "ServiceAppointmentFields": {
      "ParentRecordId": "001RM000003rwkfYAA",
      "ContactId": "003RM000006EpajYAC",
      "Status": "None",
      "AdditionalInformation": "Sample additional information",
      "ServiceTerritoryId": "0Hhxx0000004mu4",
      "Comments": "Sample comment",
      "Email": "abc@example.com",
      "Address": "1 Market Street San Francisco CA 94105 United States",
      "WorkTypeId": "08qxx0000004C92",
      "WorkTypeBlockTimeBeforeAppointment": 30,
      "WorkTypeBlockTimeAfterAppointment": 1,
      "WorkTypeBlockTimeBeforeUnit": "minutes",
      "WorkTypeBlockTimeAfterUnit": "hours",
      "ServiceAppointmentId": "08pxx0000005Ip6",
      "ScheduledEndTime": "2020-02-28T00:45:00.000Z",
      "Subject": "Apply for Privileged Customer Card",
      "AppointmentType": "null",
      "StatusCategory": "None",
      "DurationInMinutes": 60,
      "Phone": "4155551212",
      "ScheduledStartTime": "2020-02-27T23:45:00.000Z"
    },
    "AssignedResourceFields": [
      {
        "IsPrimaryResource": true,
        "ServiceResourceUserName": "Rachel Adams",
        "ServiceResourceUserId": "005xx000001X7dl",
        "AssignedResourceId": "03rxx0000004gLc",
        "ServiceResourceId": "0Hnxx0000004C92",
        "ServiceResourceUserEmail": "ra@example.com",
        "IsRequiredResource": true
      },
      {
        "IsPrimaryResource": false,
        "ServiceResourceUserName": "Andrew Collins",
        "ServiceResourceUserId": "005xx000001XPNl",
        "AssignedResourceId": "03rxx0000004gNE",
        "ServiceResourceId": "0Hnxx0000006z8q",
        "ServiceResourceUserEmail": "ac@example.com",
        "IsRequiredResource": false
      }
    ],
    "CreatedDate": "2020-02-25T01:57:39.936Z",
    "CorrelationId": "d7c0bbGiUObLF6BD3NaG"
  },
  "event": {
    "replayId": 3
  }
}
```

