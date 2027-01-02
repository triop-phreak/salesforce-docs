---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a4adb0bfe7e011b2f3d18607a117b8d8ab4379a9f8bce57fbbd06d89632473f
title: Post-Call Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-postcall.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-postcall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 098520e292a086f8d8295cd935f4468b08294ba0b61e4ea5d3e6d3496ea1bbca
products:
  - Service Cloud Voice
---



# Post-Call Actions

This section provides guidelines about how to fine-tune post-call actions.

**important:** This guide is for telephony providers who are creating a solution that integrates Salesforce Voice with their telephony system. If that’s not you, see the [Salesforce Voice with Telephony Providers Implementation Guide](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_intro.htm) or [Salesforce Help](https://help.salesforce.com/articleView?id=service.voice_about.htm&type=5). To update your solution to include Messaging capabilities from Bring Your Own Channel for CCaaS along with Voice, see the [Bring Your Own Channel for CCaaS Developer Guide](https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/guide/add-messaging-to-voice.html).

- **[Call Recordings](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-record-calls.md)**


    Each voice call supports one call recording. If a participant is added to the call, each of the component voice calls can be updated to list the recording URL and duration details.

- **[Post-Call Contact Record Sync with the Update VoiceCall API](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-setup-post-call-ctr.md)**


    This API updates a VoiceCall record after the call has ended. Use this API to update call-related parameters that are unavailable during the VoiceCall creation stage, such as callDuration and numberOfHold.

- **[After Conversation Work](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-after-conversation-work.md)**


    After Conversation Work (ACW) gives reps a set amount of time after a customer conversation to wrap up their work before they start a new conversation.

- **[Mean Opinion Score (MOS)](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-mos.md)**


    Support MOS using Salesforce Voice with Partner Telephony.
