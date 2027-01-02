---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c459b027188bba36e12fbb5690dd77bbb5ef66ec9136ebb69fdf962b8635397
title: Send Voicemails to Reps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-voicemail.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-voicemail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b162e16014bcedbf60c02cee63798f6a97fbf3ef4ad7ca9fb3fb15dd6836fb2f
products:
  - Service Cloud Voice
---

# Send Voicemails to Reps

Let customers send your reps voicemails that reps can review along with a transcription.

When your customer chooses to leave a voicemail through your telephony system, use the Telephony API to create or update a VoiceCall record. When calling the API, set the `callOrigin` parameter to `Voicemail`. See [Create a Voice Call Record](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_voicecalls_create.htm) and [Update a Voice Call Record](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_voicecalls_update.htm) in the Telephony API documentation. This call record can contain both the recording and the transcription.

**note:** When a voicemail is routed to a rep, if the transcription is still being processed in Salesforce, it may not show up when the rep accepts the voicemail. If that’s the case, the rep can refresh the page to see the transcription when it’s ready.

## Setup for Routing Voicemails

Voicemails are routed through Omni-Channel using an Omni-Channel flow. An admin can create a flow that routes voicemails to a particular queue. You can create a queue in setup and add a routing configuration to the queue (by using a routing other than External Routing).

You can also define a single flow that routes both voice calls and voicemails, and then branch your routing by using the `callOrigin` field of the VoiceCall record.

Voicemail routing can be defined for any inbound phone number in the contact center channels section.

![Voicemail routing configuration](https://developer.salesforce.com/media/voice-pt-dev-guide/voicemail_routing.png)

## Sample Sequence of Operations

1.  The customer calls the Contact Center number.
2.  The partner system creates a VoiceCall using the [Create a Voice Call Record Telephony API](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_voicecalls_create.htm).
3.  If no reps are available, the customer chooses to leave a voicemail.
4.  The customer records a voice message.
5.  The partner system updates the VoiceCall using the [Update a Voice Call Record Telephony API](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_voicecalls_update.htm). With this API call, `isActiveCall` is set to `true` to ensure that the conversation isn’t closed, as we have more updates ahead. Also, `callOrigin` is set to `"Voicemail"` to ensure that the call is tagged as a voicemail message. (Alternatively, the partner can set the `callOrigin` when creating the call earlier if they know this information when the call record is first created.)
6.  The partner system creates a transcription using the [Create a Transcript Telephony API](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_voicecalls_transcript.htm).
7.  The partner system [executes an Omni-Channel Flow using the Telephony API](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_omniflow_execute.htm). With this API, the `dialedNumber` parameter contains the routing configuration that is defined in the Contact Center details page. (Make sure that `callOrigin` is updated to `"Voicemail"` before this API call so that the flow picks the voicemail routing instructions.)
8.  The partner system does a final update (using the [Update a Voice Call Record Telephony API](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_voicecalls_update.htm)) so that the conversation is completed by setting `isActiveCall` to `false`, along with the recording details.

## Example Code

For a complete example implementation, see the [demo connector code](https://github.com/salesforce-misc/byo-demo-connector/blob/main/src/server/scrtConnector.mjs).

A sample REST call to the [Telephony API](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_voicecalls_create.htm) that includes the `callOrigin` parameter when creating a VoiceCall record:

```nolang
POST /telephony/v1/voiceCalls

{
  "callCenterApiName": "MyContactCenter",
  "vendorCallKey": "5324881f-1e84-4367-8930-f69a74b30fff",
  "to": "999999999",
  "from": "999999999",
  "initiationMethod": "Inbound",
  "callOrigin": "Voicemail",
  "startTime": "2022-08-02T17:32:28Z",
  "participants": [
    {
      "participantKey": "999999999",
      "type" : "END_USER"
    }
  ]
}
```

