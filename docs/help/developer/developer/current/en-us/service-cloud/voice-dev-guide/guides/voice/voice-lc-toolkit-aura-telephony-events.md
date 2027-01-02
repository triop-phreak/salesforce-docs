---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c311ec5e29ce38be03d4badc1b519f1038a3c61db1c7fddd0bfea06ab9b260ab
title: Salesforce Voice Aura Toolkit API Telephony Events
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-lc-toolkit-aura-telephony-events.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lc-toolkit-aura-telephony-events.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95cf8143a9a47eaf908280f510b5e13fc69bdf630b5da3700d602ad29c4d7520
products:
  - Service Cloud Voice
---

# Salesforce Voice Aura Toolkit API Telephony Events

Make your components context-aware by listening to events that take place during phone calls.

The following telephony events are available.

| Event Name          | Description                                                                                                                                              |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AUDIO_STATS         | Sent during a call, publishing real-time WebRTC audio statistics every 30 seconds.<br/>This event isn't supported in Salesforce Voice (Native Telephony). |
| CALL_STARTED        | Sent when the call starts.<br/>This event isn't supported in Salesforce Voice (Native Telephony).                                                         |
| CALL_CONNECTED      | Sent when the call connects.                                                                                                                             |
| CALL_ENDED          | Sent when the call ends.                                                                                                                                 |
| HOLD                | Sent when the call is put on hold.                                                                                                                       |
| RESUME              | Sent when the call resumes after hold.                                                                                                                   |
| MUTE                | Sent when the call is muted.                                                                                                                             |
| UNMUTE              | Sent when the call is unmuted.                                                                                                                           |
| PARTICIPANT_ADDED   | Sent when a participant is added to the call.                                                                                                            |
| PARTICIPANT_REMOVED | Sent when a participant is removed from the call.                                                                                                        |
| CONFERENCE          | Sent when participants on a three-way call are all taken off hold.                                                                                       |
| SWAP                | Sent when participants on a three-way call have their hold status swapped.<br/>This event isn't supported in Salesforce Voice (Native Telephony).         |
| PAUSE_RECORDING     | Sent when the rep pauses call recording.                                                                                                                 |
| RESUME_RECORDING    | Sent when the rep resumes call recording.                                                                                                                |
| WRAP_UP_ENDED       | Sent when the rep exits after call work status.<br/>This event isn't supported in Salesforce Voice (Native Telephony).                                    |

To subscribe to these events, add a telephony event listener for each event you want to listen to.

```javascript
// Subscribe
cmp.find("voiceToolkitApi").addTelephonyEventListener("CALL_STARTED", telephonyEventListenerFunc);

// Unsubscribe
cmp
  .find("voiceToolkitApi")
  .removeTelephonyEventListener("CALL_STARTED", telephonyEventListenerFunc);
```

When an event occurs, you receive a JSON payload that contains the event type, along with any relevant data. For instance, the CALL_STARTED event contains this payload.

```javascript
{
  "type": "CALL_STARTED",
  "detail": {
    "callId": "d7a9f1b7-fc17-43fe-8ca7-e584a2b34792",
    "callType": "outbound",
    "participant": "+1 (415) 999-0000"
  }
}
```

All payloads contain some basic information, such as the event type (type) and a unique call identifier (callId). Events can contain additional values within the detail object. Refer to the table for all the possible properties that can appear within the detail object of the payload.

| Event Name          | Payload “detail” Properties                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AUDIO_STATS         | <ul><li>`callId` (string): Unique ID of the voice call within the telephony system. For example, if the telephony system is Amazon Connect, this value is the contact ID.</li><li>`stats` (string): Media type. Possible values are: “inputChannelStats” and “outputChannelStats”.</li><li>`packetsLost` (int): Number of packets lost during transmission.</li><li>`packetsCount` (int): Number of packets transmitted.</li><li>`jitterBufferMillis` (int): Time it took to buffer incoming packets, measured in milliseconds.</li><li>`roundTripTimeMillis` (int): Time it took for the packet to travel to and from the receiver, measured in milliseconds.</li><li>`statsCount` (int): Number of times the statistics have been collected or reported. For internal use only.</li></ul><br/>This event isn't supported in Salesforce Voice (Native Telephony). |
| CALL_STARTED        | <ul><li>`callId` (string): Unique call identifier value.</li><li>`callType` (string): "inbound" or "outbound".</li><li>`participant` (string): Phone number.</li></ul> <br/>This event isn't supported in Salesforce Voice (Native Telephony).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| CALL_CONNECTED      | <ul><li>`callId` (string): Unique call identifier value.</li><li>`callType` (string): "inbound" or "outbound".</li><li>`participant` (string): Phone number.</li><li>`callAttributes` (object): additional call attributes provided by the telephony provider<br/>For example: see [CALL_CONNECTED](#call_connected).<br/>The structure of the `callAttributes` varies depending on the telephony provider. Not all values of `callAttributes` have the properties shown in the example.</li></ul>                                                                                                                                                                                                                                                                                                                                                                |
| CALL_ENDED          | <ul><li>`callId` (string): Unique call identifier value.</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| HOLD                | <ul><li>`callId` (string): Unique call identifier value.</li><li>`participant` (string): Phone number or Amazon Quick Connect name.</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| RESUME              | <ul><li>`callId` (string): Unique call identifier value.</li><li>`participant` (string): Phone number or Amazon Quick Connect name.</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| MUTE                | <ul><li>`callId` (string): Unique call identifier value.</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| UNMUTE              | <ul><li>`callId` (string): Unique call identifier value.</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| PARTICIPANT_ADDED   | <ul><li>`callId` (string): Unique call identifier value.</li><li>`participant` (string): Phone number or Amazon Quick Connect name.</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| PARTICIPANT_REMOVED | <ul><li>`callId` (string): Unique call identifier value.</li><li>`participant` (string): Phone number or Amazon Quick Connect name</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| CONFERENCE          | <ul><li>`callId` (string): Unique call identifier value .</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| SWAP                | <ul><li>`callId` (string): Unique call identifier value.</li></ul><br/>This event isn't supported in Salesforce Voice (Native Telephony).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| PAUSE_RECORDING     | <ul><li>`callId` (string): Unique call identifier value.</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| RESUME_RECORDING    | <ul><li>`callId` (string): Unique call identifier value.</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| WRAP_UP_ENDED       | <ul><li>`callId` (string): Unique call identifier value .</li></ul><br/>This event isn't supported in Salesforce Voice (Native Telephony).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |

Payloads may contain other system-generated information.

## CALL_CONNECTED

```javascript
{
    "type": "CALL_CONNECTED",
    "detail": {
        "callId": "4ba06a63-f1d3-44b6-a9ff-f57143a37c1",
        "callType": "outbound",
        "participant": "+1 (90 274-0615",
        "callAttributes":{
            "isTranscribed": "true",
            "languageCode": "en-US"
        }
    }
}
```
