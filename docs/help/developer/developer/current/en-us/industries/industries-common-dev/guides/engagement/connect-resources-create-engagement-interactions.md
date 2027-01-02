---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1e5c591cfd2310ce75f2bdb5dab894ca127ce54b32a1ca80de7a1ca2f7c1772
title: Engagement Interactions (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/engagement/connect-resources-create-engagement-interactions.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-create-engagement-interactions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55986883391fc58b39e30d1a20d8f57a2025090f58eadf66ac1ca0f6c630784d
products:
  - Industry Solutions
---

# Engagement Interactions (POST)

Create engagement interaction, engagement attendee, and engagement topic records.

## Resource



```nolang
/connect/service-excellence/engagement-interactions
```

## Resource Example



```nolang
https://yourInstance.salesforce.com/services/data/v68.0/connect/service-excellence/engagement-interactions
```

## Available Version

55.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

### JSON Example



```nolang
{
  "engagementInteraction": {
    "initiatingAttendeeId": "testattendeeid",
    "attendeeAuthenticated": true,
    "attendeeVerified": true,
    "startDateTime": "2022-04-17T12:00:00.000Z",
    "endDateTime": "2022-04-17T12:04:00.000Z",
    "communicationChannel": "Voice Call",
    "sentiment": "Positive",
    "contextId": "testcontextid",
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
    ],
    "engagementAttendees": [
      {
        "startDateTime": "2022-04-17T12:00:00.000Z",
        "endDateTime": "2022-04-17T12:04:00.000Z",
        "externalAttendeeId": "testattendeeid",
        "internalAttendeeId": "INTERNAL_ATTENDEE_ID",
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
    ],
    "engagementTopics": [
      {
        "topicId": "testtopicid",
        "relatedPersonId": "testrelatedpersonid",
        "name": "fee reversal",
        "parentTopicId": "testparenttopicid",
        "processName": "Card Fee Reversal",
        "processType": "Flow",
        "processStatus": "Completed",
        "interactionSummary": "Summary",
        "processFailureReason": "unknown",
        "customFieldsList": [
          {
            "key": "sampleCheckbox__c",
            "value": true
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
            "key": "sampleLocation__c",
            "value": {
              "latitude": 12,
              "longitude": 17
            }
          },
          {
            "key": "sampleNumber__c",
            "value": 1706
          },
          {
            "key": "samplePercentage__c",
            "value": 17
          },
          {
            "key": "samplePhoneNumber__c",
            "value": "1234567890"
          }
        ]
      }
    ]
  }
}
```

### Properties

| Name                    | Type                                                                                           | Description                              | Required or Optional | Available Version |
| ----------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------- | -------------------- | ----------------- |
| `engagementInteraction` | [Engagement Interaction Create Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-engagement-interaction-create-input.md) | Create an engagement interaction record. | Required             | 55.0              |

## Response Body for POST

[Engagement Interaction Create Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-engagement-interaction-create-output.md)
