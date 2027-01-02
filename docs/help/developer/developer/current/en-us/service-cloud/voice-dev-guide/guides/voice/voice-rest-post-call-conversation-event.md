---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51a6b19a9ffbac6cc3a6e2de58fe90dcfaadeb475f3e50ecd81da6da2c4f5a62
title: Store a Post-Call Conversation Event
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-rest-post-call-conversation-event.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-post-call-conversation-event.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d28da8b11abb94dbeca3d340f26b4e309d17c4112893fec21a266a5e4ce1ffd
products:
  - Service Cloud Voice
---

# Store a Post-Call Conversation Event

Store post-call conversation events generated from intelligence sources, such as Amazon Connect Contact Lens, into the conversation data store. Users can also specify the target objects (for example, VoiceCall, ConversationEntry) related to the specific event.

Salesforce uses these stored events and relationships to display call insights after a call ends. The data can also be linked to other Salesforce standard objects, such as VoiceCall and ConversationEntry.

This API should only be invoked after a conversation closes.

## URI

`https://{MyDomain}.my.salesforce-scrt.com/telephony/v1/voiceCalls/{vendorCallKey}/postConversationEvents`

Where `{MyDomain}` is a value configured as part of Salesforce Voice setup and `vendorCallKey` is the unique ID of the voice call (VoiceCall) record within the telephony system. For example, if the telephony system is Amazon Connect, this value is the contact ID in Amazon Connect. In transfer use cases where there are multiple VoiceCall objects associated to a single call, use the vendorCallKey of the first voice call record created for the call. This value can only be the unique call identifier of the first contact for the conversation. This value can't be a Salesforce `voiceCallId`.

## HTTP Method

POST

## Headers

- Authorization: Bearer \<token>

    - : String. Standard header. The authorization token, where \<token> is the JSON Web Token (JWT). Required.

- Content-Type: \<format>

    - : String. Standard header. The format of the request body. Valid formats include JSON and XML. For example, `application/json` or `application/xml`. Required.

- Telephony-Provider-Name: \<telephony provider name>

    - : String. Custom header. The name of the telephony provider that calls this API. For example, `Amazon Connect`.

## Parameters

|Property Name|Type|Description|Required|
|-------------|----|-----------|--------|
|`service`|string|The intelligence source of the events. Possible values are:<ul><li>AmazonConnectContactLens</li></ul>|Yes|
|`events`|array|A piece of signal data generated post-call from a voice call between a rep and end user. This data is used for post-call event analysis.  Events must be sorted in chronological ascending order by startTime.<br/>For example, the following snippet displays event data used for post-call analysis:<br/>See [events](#events).|Yes|
|`events.type`|string|The signal type of the event. Possible values are:<ul><li>IntelligenceSignal__Sentiment</li></ul>|Yes|
|`events.value`|string|The value of the signal detected. For type IntelligenceSignal__Sentiment, the value represents the sentiment of the words spoken by the participants in the call, ranging between -1000 (most negative) and 1000 (most positive). A value of zero (0) represents a neutral sentiment.|Yes|
|`events.startTime`|int64|The date and time (in UTC) when this event started. Measured in milliseconds since the Unix epoch.|Yes|
|`events.endTime`|int64|The date and time (in UTC) when this event ended. Measured in milliseconds since the Unix epoch.|Yes|
|`events.participant`|string|The voice call participant type that generated the signal. Possible values are:<ul><li>AGENT - Represents a rep.</li></ul><ul><li>CUSTOMER - Represents a customer.</li></ul>|Yes|

## events

```nolang
{
  "type": "IntelligenceSignal__Sentiment",
  "value": "-1000",
  "startTime": 1573503301,
  "endTime": 1573503320,
  "participant": "CUSTOMER"
}
```

## Example

Request:

```nolang
POST /telephony/v1/voiceCalls/5324881f-1e84-4367-8930-f69a74b30ca6/postConversationEvents

{
  "service": "AmazonConnectContactLens",
  "events": [ // sort by startTime
    {
      "type": "IntelligenceSignal__Sentiment",
      "value": "1000",
      "startTime": 1573503300,
      "endTime": 1573532140,
      "participant": "AGENT"
     },
     {
      "type": "IntelligenceSignal__Sentiment",
      "value": "-1000",
      "startTime": 1573503301,
      "endTime": 1573503320,
      "participant": "CUSTOMER"
    }
  ]
}
```

Response:

```nolang
{
  status: “202 Accepted” 
}
```

