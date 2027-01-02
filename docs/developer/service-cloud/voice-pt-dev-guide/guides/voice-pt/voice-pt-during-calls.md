---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 797b8ac8b50e8410d089d6439a1e1511069a29f38aaee1eca6a3f9be10849a1b
title: During Call Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-during-calls.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-during-calls.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc101e9fc56001c38b98d49eebb0fd1483e28e224c02ed5f0b5542185351b543
products:
  - Service Cloud Voice
---



# During Call Actions

This section provides guidelines about actions you can take during a call.

**important:** This guide is for telephony providers who are creating a solution that integrates Salesforce Voice with their telephony system. If that’s not you, see the [Salesforce Voice with Telephony Providers Implementation Guide](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_intro.htm) or [Salesforce Help](https://help.salesforce.com/articleView?id=service.voice_about.htm&type=5). To update your solution to include Messaging capabilities from Bring Your Own Channel for CCaaS along with Voice, see the [Bring Your Own Channel for CCaaS Developer Guide](https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/guide/add-messaging-to-voice.html).

- **[Associate Partner Telephony Users and Groups with Queues](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-users-groups-queues.md)**


    Set up queue management to associate partner telephony users and groups with Salesforce Voice queues.

- **[Change Status While on a Call](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-pending-status-change.md)**


    With the pending status change feature, reps can change their Omni-Channel status while on a call.

- **[Transcribe Calls in Real Time](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-transcribe-calls.md)**


    To see transcriptions in real time, add the Enhanced Conversation component to the Voice Call record page through the Lightning App Builder. You can add this component for orgs that use Salesforce Voice with Amazon Connect. For orgs that use Salesforce Voice with Partner Telephony, add this component only if your telephony provider supports transcription.

- **[Send Real-Time Signals](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-voicecalls-realtime-conversation.md)**


    Voice resiliency ensures that calls can still go through when the number of conversations is over limit or when the background service is affected.

- \*\*[Supervisor Listen In or Barge In with Salesforce Voice with Partner Telephony](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-advanced-supervisor-listen-in.md)


    When a rep belongs to a supervised group, a supervisor can monitor their active calls using the Supervisor Panel.

- **[Send Additional Call Information](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-additional-call-info.md)**


    You can disable certain call handling options such as end call, dial pad, and phone book in the softphone.
