---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ede7819767aa04837b99fbe3139978fdf78fb32fcf84519a5a71e526b3d987e6
title: WhatsApp Send Events
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/transactional_ott_events.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/transactional_ott_events.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d69f6ce1faa7f9b7a667d5818fa6fd2e6c945c9c65d5cb298ba2037196419f00
products:
  - Marketing Cloud Engagement
---
# WhatsApp Send Events

The Event Notification Service supports these event notification types and their corresponding payloads for WhatsApp messaging.

| Notification Event Category | Notification Event Type | Description                                                                                                                                                                                                                                   |
| --------------------------- | ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SendEvents`                | `OttNotSent`            | Indicates that the message wasn’t sent to Meta, or Meta didn’t accept the request to send this message. ENS sends this notification type for messages sent that don’t originate from the Transactional API, such as those sent from journeys. |
| `TransactionalSendEvents`   | `OttNotSent`            | Indicates that the message wasn’t sent to Meta, or Meta didn’t accept the request to send the message. ENS sends this notification type only for messages sent by using the Transactional API.                                                |

## Not Sent Events

ENS produces an `OttNotSent` notification if a WhatApp message isn't sent. `OttNotSent` notifications can have the attributes listed in this table.

| Attribute           | Type   | Description                                                                                                                                                        |
| ------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `activityId`        | string | Unique ID for the Journey Builder activity that sent this message. Delivery receipts include this attribute only if the value of `sendMethod` is `JourneyBuilder`. |
| `activityName`      | string | The name of the journey activity that sent the message. Delivery receipts include this attribute only if the value of `sendMethod` is `JourneyBuilder`.            |
| `channelId`         | string | The sender ID, such as a phone number, used to send the message to the subscriber.                                                                                 |
| `contactKey`        | string | If the contact information for the transactional message matches a subscriber in Marketing Cloud Engagement, this field contains the subscriber key.               |
| `eid`               | string | The Business Unit ID of the account that produced the event.                                                                                                       |
| `eventCategoryType` | string | The type of the event. Possible values are `TransactionalSendEvents.OttNotSent` and `SendEvents.OttNotSent`.                                                       |
| `journeyId`         | string | The unique ID of the journey that sent the message. Delivery receipts include this attribute only if the value of `sendMethod` is `JourneyBuilder`.                |
| `journeyName`       | string | The name of the journey that sent the message. Delivery receipts include this attribute only if the value of `sendMethod` is `JourneyBuilder`.                     |
| `journeyVersion`    | number | The version number of the journey sent the message. Delivery receipts include this attribute only if the value of `sendMethod` is `JourneyBuilder`.                |
| `messageKey`        | string | A unique message key generated during the transactional send request. Delivery receipts include this attribute only for transactional send events.                 |
| `mid`               | string | The Enterprise ID of the account that produced the event.                                                                                                          |
| `mobileNumber`      | string | The subscriber’s phone number.                                                                                                                                     |
| `reason`            | string | Reason for failure from Meta. For more information, see [Meta error codes](https://developers.facebook.com/docs/whatsapp/cloud-api/support/error-codes/).          |
| `senderType`        | string | The app used to send the message. The only supported value is `WhatsApp`.                                                                                          |
| `sendType`          | string | The type of send. Possible values are `TransactionalSend` and `JourneyBuilder`.                                                                                    |
| `status`            | string | The status of the message. Possible values are `NOTSENT` and `Unknown`.                                                                                            |
| `timestampUTC`      | number | The date and time when the message was sent, shown as a UTC epoch timestamp.                                                                                       |

### Transactional Message Payload Example

This example shows a not sent event notification for a transactional WhatsApp message.

```json
{
  "eventCategoryType": "TransactionalSendEvents.OttNotSent",
  "eid": 1982,
  "mid": 2507,
  "senderType": "WhatsApp",
  "channelId": "9988776655",
  "sendType": "Transactional",
  "messageKey": "uHi8JOr630KHAJ5tuplsqg",
  "status": "NOTSENT",
  "reason": "131026",
  "timestampUTC": 1710240312,
  "contactKey": "ContactExample",
  "mobileNumber": "99999999999"
}
```

### Journey Message Payload Example

This example shows a not sent event notification for a WhatsApp message sent from a journey.

```json
{
  "eventCategoryType": "SendEvents.OttNotSent",
  "eid": 1982,
  "mid": 2507,
  "senderType": "WhatsApp",
  "channelId": "9988776655",
  "sendType": "JourneyBuilder",
  "messageKey": "uHi8JOr630KHAJ5tuplsqg",
  "status": "NOTSENT",
  "reason": "131026",
  "timestampUTC": 1710240312,
  "contactKey": "ContactExample",
  "mobileNumber": "99999999999",
  "journeyId": "b2fca3b5-5bce-44ce-8e6a-cc852d247ed5",
  "activityId": "00b375bd-51f9-470a-a87b-0a1fc8919000",
  "journeyName": "ExampleJourneyName",
  "journeyVersion": 1,
  "activityName": "ExampleActivityName"
}
```

## See Also

- [WhatsApp Delivery Receipt Events](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/engagement_ott_events_delivery_receipts.md)
