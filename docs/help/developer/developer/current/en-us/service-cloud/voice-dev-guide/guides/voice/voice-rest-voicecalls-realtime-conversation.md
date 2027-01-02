---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5357948a88bbdeea394ba992bb77e8b4fe86a832198cf0f90d62f0b73780e587
title: Send a Real-Time Conversation Event
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-rest-voicecalls-realtime-conversation.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-voicecalls-realtime-conversation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14309db9ee24928dbb8b5472b8fc65ca4cf057e462e5467419d70c676e53396e
products:
  - Service Cloud Voice
---

# Send a Real-Time Conversation Event

Send real-time conversation events generated from intelligence sources to the rep console.

Send real-time conversation events generated from intelligence sources to the rep console so administrators can create rules based on the signals to trigger Einsten Next Best Action or auto-launched flows. The signals are also sent to the Salesforce Voice Toolkit API.

## URI

`https://{MyDomain}.my.salesforce-scrt.com/telephony/v1/voiceCalls/{vendorCallKey}/realtimeConversationEvents`

Where `{MyDomain}` is a value configured as part of Salesforce Voice setup and `vendorCallKey` is the unique ID of the voice call (VoiceCall) record within the telephony system. For example, if the telephony system is Amazon Connect, this value is the contact ID in Amazon Connect. In transfer use cases where there are multiple VoiceCall objects associated with a single call, use the vendorCallKey of the first voice call record created for the call. This value can only be the unique call identifier of the first contact for the conversation. This value can't be a Salesforce `voiceCallId`.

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
|`service`|string|The intelligence source for the events. This is a partner-provided value. For example, set this value to `AmazonConnectContactLens` for Amazon Connect, `CXoneAgentAssistService` for NICE, or `VonageConversationalInsights` for Vonage.<br/>Contact your Salesforce representative to verify that your partner contact center supports this feature.|Yes|
|`events`|array|A piece of signal data generated in real time from a voice call between a rep and end user. Events must be sorted in chronological ascending order by startTime. For example, this snippet displays a piece of signal data. See [events](#events).|Yes|
|`events.type`|string|The signal type of the event. Possible values are:<ul><li>IntelligenceSignal__Category</li><li>IntelligenceSignal__Sentiment</li></ul>|Yes|
|`events.value`|string|If `events.type` is `IntelligenceSignal__Category`, this is the value of the signal generated in real time by the telephony vendor. For example, it could be a Contact Lens rule defined in Amazon Connect.<br/>If `events.type` is `IntelligenceSignal__Sentiment`, this represents the sentiment score for the participant (event.participant) in the call. The score is used to evaluate rep performance over time and identify coaching opportunities. The score must be between -1000 and 1000, with 1000 being the best, most positive score possible. The value is rounded up to two (2) decimal points.|Yes|
|`events.startTime`|int64|The date and time (in UTC) when this event started. Measured in milliseconds since the Unix epoch.|Yes|
|events.score|string|The confidence score, which evaluates how confident the vendor is about the accuracy of the value (events.value). The score must be between 0 and 1000, where 1000 means the vendor is very confident that the signal is accurate. This value comes from the partner telephony service provider.|No|
|event.participant|string|The voice call participant type that generated the signal. Possible values are:<ul><li>AGENT - Represents a rep.</li><li>CUSTOMER - Represents a customer.</li></ul> This field is only required if `events.type` is `IntelligenceSignal__Sentiment`.|Depends. See description.|

## events

```nolang
{
  "type": "IntelligenceSignal__Category",
  "value": "CustomerAngry",
  "startTime": 1573503450
}
```

## Example

Request:

```nolang
POST /telephony/v1/voiceCalls/5324881f-1e84-4367-8930-f69a74b30ca6/realtimeConversationEvents

{
  "service": "AmazonConnectContactLens",
  "events": [
    {
      "type": "IntelligenceSignal__Category",
      "value": "OrderStatusCheckingHelp",
      "startTime": 1573503300
    },
    {
      "type": "IntelligenceSignal__Category",
      "value": "CustomerAngry",
      "startTime": 1573503450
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

## Example

Request:

```nolang
POST /telephony/v1/voiceCalls/5324881f-1e84-4367-8930-f69a74b30ca6/realtimeConversationEvents

{ 
 "service":"CxoneAgentAssistService",
  "persist":false,
  "events":   [
    {
      "type": "IntelligenceSignal__Sentiment",
      "value": "400.13",
      "startTime": 16898867880000,
      "score": 10,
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

