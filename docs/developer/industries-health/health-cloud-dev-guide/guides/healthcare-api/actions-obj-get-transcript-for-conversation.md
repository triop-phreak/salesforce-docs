---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55e2b2d7a6a4201aeefa75cd6cd31da22ad357dd891602c39fe4e3d854a41099
title: Get Transcript from Conversation Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/actions-obj-get-transcript-for-conversation.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-get-transcript-for-conversation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19c7e7b8a2e479900b0f86785f4ee603b58e1904280ff6e3133024b0b1b14db7
products:
  - Health
---

# Get Transcript from Conversation Action

Gets the transcript for a specified conversation record such as voice call, messaging session, or chat transcript.

This action is available in API version 64.0 and later.

## Special Access Rules

The Get Transcript from Conversation action is available in Home Health and Service Voice.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/custom/getTranscriptForConversation`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: GET

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`conversationRecordId`|String|Required<br/>The ID of the voice call, messaging session, or chat transcript to get the conversation transcript for.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`conversationTranscript`|String|The conversation transcript that’s associated with the specified voice call, messaging session, or chat transcript record.|

## Example

**GET**

This sample request is for the Get Transcript from Conversation action.


```nolang

[
  {
    "inputParameters": {
      "conversationRecordId": "003XXXXXXXXXXXXXXX"
    }
  }
]
```

This sample response is for the Get Transcript from Conversation action.


```nolang
{
  "isSuccess": true,
  "outputValues": {
    "conversationTranscript": "Agent: Hello, how can I help you? <br>Customer: I need help with my quotes. <br>"
  },
  "errors": []
}
```

