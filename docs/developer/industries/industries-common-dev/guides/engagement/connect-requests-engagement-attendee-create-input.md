---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b22dcd99d62b8a5e43608847e4245c6b62d62efb184413a3507d3f7ce1ebbc6d
title: Engagement Attendee Create Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/engagement/connect-requests-engagement-attendee-create-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-engagement-attendee-create-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b560128d4ee69bbb1fe0e8ddd4f8d8726aff3f5795c32569ec1a19d6ac49c29
products:
  - Industry Solutions
---

# Engagement Attendee Create Input

Input representation to create an engagement attendee record.

## Root XML tag

`<engagementAttendee>`

## JSON Example



```nolang
{
  "engagementAttendees": [
    {
      "startDateTime": "2022-04-17T12:00:00.000Z",
      "endDateTime": "2022-04-17T12:04:00.000Z",
      "externalAttendeeId": "TEST_EXTERNAL_ATTENDEE_ID",
      "internalAttendeeId": "TEST_INTERNAL_ATTENDEE_ID",
      "role": "Self",
      "verificationTime": "2022-04-17T12:02:00.000Z",
      "isAuthenticated": true,
      "isVerified": true,
      "customFieldsList": [
        {
          "key": "sampleCheckBox__c",
          "value": true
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
          "key": "sampleLocation__c",
          "value": {
            "latitude": 12,
            "longitude": 17
          }
        }
      ]
    }
  ]
}
```

## Properties

| Name                      | Type                                                                        | Description                                                                                                                                    | Required or Optional | Available Version |
| ------------------------- | --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `customFieldsList`        | [Engagement Custom Fields Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-custom-fields-input.md)[] | The custom fields and their values for engagement attendees.                                                                                   | Optional             | 56.0              |
| `endDateTime`             | String                                                                      | The date and time when an engagement with an attendee ended.                                                                                   | Optional             | 55.0              |
| `engagementInteractionId` | String                                                                      | The ID of the associated engagement interaction record.                                                                                        | Required             | 55.0              |
| `externalAttendeeId`      | String                                                                      | The external user related to an engagement, such as the customer or partner.                                                                   | Optional             | 55.0              |
| `id`                      | String                                                                      | The ID of the engagement attendee record.                                                                                                      | Required             | 55.0              |
| `internalAttendeeId`      | String                                                                      | The internal user related to the engagement, such as the call center agent.                                                                    | Optional             | 55.0              |
| `isAuthenticated`         | String                                                                      | Indicates whether the initiating attendee of an engagement interaction was authenticated through IVR or Web channel (`true`) or not (`false`). | Required             | 55.0              |
| `isVerified`              | Boolean                                                                     | Indicates whether the initiating attendee of the engagement interaction was verified (true) or not (false).                                    | Required             | 55.0              |
| `ownerId`                 | String                                                                      | The Salesforce ID of the person who owns an engagement attendee record.                                                                        | Required             | 55.0              |
| `role`                    | String                                                                      | The role of an engagement attendee.                                                                                                            | Optional             | 55.0              |
| `startDateTime`           | String                                                                      | The date and time when an engagement with an attendee started.                                                                                 | Required             | 55.0              |
| `verificationTime`        | String                                                                      | The time when an attendee was verified for an engagement interaction.                                                                          | Optional             | 55.0              |
