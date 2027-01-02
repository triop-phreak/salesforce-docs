---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00469f2d0a13f22673c7751f446b0015724239b4c817f017d4c6cd48f646bb36
title: Additional Info
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-additional-info.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-additional-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 090c4ef95bcd059937ed72dcbc52732d81c77c1f422c99033b073f6a4fba0aa6
products:
  - Service Cloud Voice
---



# Additional Info

This section provides additional information about your Salesforce Voice with Partner Telephony implementation.

**important:** This guide is for telephony providers who are creating a solution that integrates Salesforce Voice with their telephony system. If that’s not you, see the [Salesforce Voice with Telephony Providers Implementation Guide](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_intro.htm) or [Salesforce Help](https://help.salesforce.com/articleView?id=service.voice_about.htm&type=5). To update your solution to include Messaging capabilities from Bring Your Own Channel for CCaaS along with Voice, see the [Bring Your Own Channel for CCaaS Developer Guide](https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/guide/add-messaging-to-voice.html).

- **[Einstein Conversation Insights (Call Coaching)](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-einstein-conversation-insights.md)**


    Provide support for Einstein Conversation Insights to Salesforce Voice reps.

- **[Replay Active Calls on Refresh](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-advanced-replay-active-calls.md)**


    When a rep refreshes the Salesforce page in the middle of a call, `getActiveCalls()` is called to restore the state of the VoiceCall record page and to attempt to replay the call with the same payload.

- **[Host the Connector as a Visualforce Page](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-advanced-host-the-connector-as-vf.md)**


    You can also host your connector as a Visualforce page in Salesforce and package it.

- **[Call Scenario Diagrams](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-advanced-call-scenario-diagrams.md)**


    Understand different call scenarios, such as a rep receiving or declining an inbound call or multiparty and consult calls.

- \*\*[Line-Specific Controls with Salesforce Voice with Partner Telephony](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-advanced-line-specific-controls.md)


    We now support enabling and disabling the Remove Participant UI control for each participant during a conference call. For example, you can disable the Remove Participant UI control for the primary caller.

- **[Download Connector Logs](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-connector-logs.md)**


    Partners can log messages from their connector and then download these logged messages as a text file.
