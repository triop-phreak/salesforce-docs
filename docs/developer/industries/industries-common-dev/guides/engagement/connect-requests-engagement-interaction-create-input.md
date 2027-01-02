---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55dc816b49d4c849f4a2b0f3006687ca300e9cbef502798ad78687ff534c5097
title: Engagement Interaction Create Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/engagement/connect-requests-engagement-interaction-create-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-engagement-interaction-create-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77cd5be481cbc8307089aba238d18eb0b8f8c11fca55110db45d04b1f28ab4a6
products:
  - Industry Solutions
---

# Engagement Interaction Create Input

Input representation to create an engagement interaction record.

## Root XML tag

`<engagementInteraction>`

## JSON Example



```nolang
{
  "engagementInteraction": {
    "initiatingAttendeeId": "testattendeeid",
    "attendeeAuthenticated": true,
    "attendeeVerified": true,
    "startDateTime": "2022-04-17T12:00:00.000Z",
    "endDateTime": "2022-04-17T12:04:00.000Z",
    "communicationChannel": "Voice Call",
    "sentiment": "Test",
    "contextId": "TestContextId",
    "externalIdentifierId": "external_identifier_id",
    "type": "Inbound",
    "mappedState": "New",
    "status": "New",
    "attendeeVerificationTime": "2022-04-17T12:02:00.000Z",
    "reason": "Unknown Charges",
    "phoneNumber": "9999999999",
    "customFieldsList": [
      {
        "key": "sampleLocation__c",
        "value": {
          "latitude": 12,
          "longitude": 17
        }
      },
      {
        "key": "sampleCheckbox__c",
        "value": "true"
      },
      {
        "key": "sampleDate__c",
        "value": "06/17/2022"
      },
      {
        "key": "sampleDateTime__c",
        "value": "2022-04-17T12:00:00.000Z"
      },
      {
        "key": "sampleEmail__c",
        "value": "sample@email.com"
      },
      {
        "key": "samplePercentage__c",
        "value": 17
      },
      {
        "key": "samplePicklist__c",
        "value": "pick1"
      }
    ]
  }
}
```

## Properties

| Name                       | Type                                                                                       | Description                                                                                                                                                                                                                                                                    | Required or Optional | Available Version |
| -------------------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------- | ----------------- |
| `attendeeAuthenticated`    | Boolean                                                                                    | Indicates whether the initiating attendee of an engagement interaction was authenticated through interactive voice response (IVR) or Web channel (`true`) or not (`false`).<br>The default value is `false`.                                                                   | Optional             | 55.0              |
| `attendeeVerificationTime` | String                                                                                     | The time when the attendee was verified for an engagement interaction. You can manually set this time. If `isAttendeeVerified` is set to true, then if you don’t manually set this time, it is set based on the current system date and time.                                  | Optional             | 55.0              |
| `attendeeVerified`         | Boolean                                                                                    | Indicates whether the initiating attendee of an engagement interaction was verified (`true`) or not (`false`).                                                                                                                                                                 | Required             | 55.0              |
| `communicationChannel`     | String                                                                                     | The communication channel through which an engagement interaction occurred. Possible values are:<ul><li>`In-Person`</li><li>`Video Call`</li><li>`Voice Call`</li><li>`Web Chat`</li></ul>You can set custom values.                                                           | Required             | 55.0              |
| `contextId`                | String                                                                                     | The ID of the record that’s considered as the context for an engagement interaction. For example, when a customer initiates an engagement interaction by booking a service appointment for an inquiry, the service appointment is the context for that engagement interaction. | Optional             | 55.0              |
| `customFieldsList`         | [Engagement Custom Fields Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-custom-fields-input.md)[]                | The custom fields and their values for engagement interactions.                                                                                                                                                                                                                | Optional             | 56.0              |
| `endDateTime`              | String                                                                                     | The date and time when an engagement interaction ended.                                                                                                                                                                                                                        | Optional             | 55.0              |
| `engagementAttendees`      | [Engagement Attendee Create Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-engagement-attendee-create-input.md)[] | Create engagement attendee records.                                                                                                                                                                                                                                            | Optional             | 55.0              |
| `engagementTopics`         | [Engagement Topic Create Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-engagement-topic-create-input.md)[]       | Create engagement topic records.                                                                                                                                                                                                                                               | Optional             | 55.0              |
| `externalIdentifierId`     | String                                                                                     | The unique external identifier of an engagement interaction.                                                                                                                                                                                                                   | Optional             | 55.0              |
| `id`                       | String                                                                                     | The ID of an engagement interaction.                                                                                                                                                                                                                                           | Required             | 55.0              |
| `initiatingAttendeeId`     | String                                                                                     | The attendee who has initiated the engagement interaction.                                                                                                                                                                                                                     | Optional             | 55.0              |
| `mappedState`              | String                                                                                     | The state of an engagement interaction that changes when the status of the interaction gets updated. Possible values are:<ul><li>`Completed`</li><li>`In Progress`</li><li>`New`</li></ul>The default value is `New`.                                                          | Optional             | 55.0              |
| `phoneNumber`              | Phone                                                                                      | The phone number of the caller which is used to determine the context during a subsequent call.                                                                                                                                                                                | Optional             | 57.0              |
| `reason`                   | String                                                                                     | The reason for an engagement as stated by a customer during the engagement interaction.                                                                                                                                                                                        | Optional             | 55.0              |
| `sentiment`                | String                                                                                     | The sentiment of an engagement interaction attendee about the engagement interaction. Possible values are:<ul><li>`Negative`</li><li>`Neutral`</li><li>`Positive`</li></ul>You can set custom values.                                                                          | Optional             | 55.0              |
| `startDateTime`            | String                                                                                     | The date and time when an engagement interaction started.                                                                                                                                                                                                                      | Required             | 55.0              |
| `status`                   | String                                                                                     | The current status of an engagement interaction, which also impacts the interaction state.                                                                                                                                                                                     | Optional             | 55.0              |
| `type`                     | String                                                                                     | The type of interaction that was initiated by the attendee. Possible values are:<ul><li>`Inbound Interaction`</li><li>`Outbound Interaction`</li></ul><br>You can set custom values.                                                                                           | Optional             | 55.0              |
