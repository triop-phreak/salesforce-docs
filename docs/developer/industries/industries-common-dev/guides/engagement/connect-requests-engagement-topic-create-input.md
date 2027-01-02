---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03ac97c08073b4be90ca458586292767b40199ad1dd7952356ecaaecc401dafa
title: Engagement Topic Create Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/engagement/connect-requests-engagement-topic-create-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-engagement-topic-create-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f7aa4efccae1a85a228210eceea5908b2022ba79d20657b7f5a42f60b8dee58
products:
  - Industry Solutions
---

# Engagement Topic Create Input

Input representation to create an engagement topic record.

## Root XML tag

`<engagementTopic>`

## JSON Example



```nolang
{
  "engagementTopics": {
    "topicId": "testTopicId",
    "relatedPersonId": "testRelatedPersonId",
    "name": "fee reversal",
    "parentTopicId": "testParentTopicId",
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
}
```

## Properties

| Name                      | Type                                                                        | Description                                                                                                                                                                                  | Required or Optional | Available Version |
| ------------------------- | --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `customFieldsList`        | [Engagement Custom Fields Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-custom-fields-input.md)[] | The custom fields and their values for engagement topics.                                                                                                                                    | Optional             | 56.0              |
| `engagementInteractionId` | String                                                                      | The ID of the engagement interaction record associated with an engagement topic record.                                                                                                      | Required             | 55.0              |
| `id`                      | String                                                                      | The ID of an engagement topic record.                                                                                                                                                        | Required             | 55.0              |
| `interactionSummary`      | String                                                                      | The summary of the engagement interaction.                                                                                                                                                   | Optional             | 55.0              |
| `name`                    | String                                                                      | The name of the engagement topic record.                                                                                                                                                     | Required             | 55.0              |
| `ownerId`                 | String                                                                      | The Salesforce ID of the person who owns this engagement topic record.                                                                                                                       | Required             | 55.0              |
| `parentTopicId`           | String                                                                      | The parent engagement topic record that’s associated with this engagement topic.                                                                                                             | Optional             | 55.0              |
| `processFailureReason`    | String                                                                      | The reason a process failed during an engagement interaction.                                                                                                                                | Optional             | 55.0              |
| `processName`             | String                                                                      | The name of the process executed during an engagement interaction.                                                                                                                           | Optional             | 55.0              |
| `processStatus`           | String                                                                      | The current status of a process that’s executed during the engagement interaction. Possible values are:<ul><li>`Canceled`</li><li>`Completed`</li><li>`Failed`</li><li>`Initiated`</li></ul> | Optional             | 55.0              |
| `processType`             | String                                                                      | The type of the process executed during the engagement interaction.                                                                                                                          | Optional             | 55.0              |
| `relatedPersonId`         | String                                                                      | The person for whom an engagement interaction was initiated.                                                                                                                                 | Optional             | 55.0              |
| `topicId`                 | String                                                                      | The engagement topic record that’s associated with the parent engagement topic.                                                                                                              | Optional             | 55.0              |
