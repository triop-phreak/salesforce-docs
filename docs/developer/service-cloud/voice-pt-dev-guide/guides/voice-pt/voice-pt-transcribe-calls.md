---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5486281a422486930b122bd5376599d5750c472edea3725d07e28608f8c9f908
title: Transcribe Calls in Real Time
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-transcribe-calls.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-transcribe-calls.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 345d346921dcfd1dce53567075d3b388b32658d7c8abfde5a0ff0e378bf7629d
products:
  - Service Cloud Voice
---

# Transcribe Calls in Real Time

To see transcriptions in real time, add the Enhanced Conversation component to the Voice Call record page through the Lightning App Builder. You can add this component for orgs that use Salesforce Voice with Amazon Connect. For orgs that use Salesforce Voice with Partner Telephony, add this component only if your telephony provider supports transcription.

You can create and send transcripts for one voice call at a time or in bulk. To send transcripts for one voice call at a time, use the Create Transcript API. To send transcripts in bulk, use the Create Transcripts in Bulk API. You can also use the Connect REST API to upload or update transcripts.

The Create Transcript API and Create Transcripts in Bulk API use JWT authorization to communicate with Salesforce, so make sure to send the transcribed messages with a valid JWT token.

You can also use the Connect REST API to upload or update transcripts.

Review the following information before you configure real-time transcription:

- Review the transcript-related limitations specified in the Salesforce Voice Limits and Limitations page.
- When specifying the `vendorCallKey` for a transferred call, use the `vendorCallKey` of the `parentVoiceCall`. That is, use the `vendorCallKey` of the voice call (`VoiceCall`) record for the call with the original rep.
- In consult call use cases where a consult call hasn't merged with a multiparty call, use the `vendorCallKey` of the voice call record created for the consult call. To transcribe a consult call after it has merged with a multiparty call, use the `vendorCallKey` of the first voice call record created for the multiparty call.
- During a conversation that involves a transfer, all calls in the conversation get transcripts from the entire call. After the call ends, the transcript disappears from the conversation body component for a brief period while the post-call association takes place.
- The post-call association process is triggered by the conversation closed event. This process ensures that the transcript for each call segment only includes the conversation during that time period. This process can take a few minutes.

**See Also**

- [_Salesforce Voice with Telephony Providers Implementation Guide:_ Create a Transcript](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_voicecalls_transcript.htm)
- [*Salesforce Voice with Telephony Providers Implementation Guide:* Create Transcripts in Bulk](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/﻿voice_rest_voicecalls_transcript_bulk.htm)
- [_Salesforce Voice with Telephony Providers Implementation Guide:_ Upload or Update Transcripts with Connect REST API](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_connect_overview.htm)
- [_Salesforce Voice with Telephony Providers Implementation Guide:_ Increase Performance of the ContactLensProcessor Lambda Function](https://developer.salesforce.com/docs/atlas.en-us.voice_pt_developer_guide.meta/voice_pt_developer_guide/voice_pt_transcribe_calls.htm)
- [_Salesforce Help:_ Salesforce Voice Limits and Limitations](https://help.salesforce.com/s/articleView?id=service.voice_limitations.htm&type=5)
