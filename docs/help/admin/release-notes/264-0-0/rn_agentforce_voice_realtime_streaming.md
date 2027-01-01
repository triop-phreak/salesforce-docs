---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9cff805e711402e90bcbf4fff3a7cc0976e61d18033b450434f0261e8e0252ab
title: Transfer Calls to Agentforce Voice Using Real-Time Streaming
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_voice_realtime_streaming.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_voice_realtime_streaming.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3cda397a74c324a125c92e6f3c5df0ff10bbe09663d32f9c5b5ee6ecf164d5d0
description: You no longer need a dedicated static phone number or a SIP trunk configuration to route calls to your voice-enabled agent. With Real-Time Streaming, Amazon Connect can stream call audio directly to Agentforce over a WebSocket connection.
products:
  - Cross Cloud
release: "264"
---
# Transfer Calls to Agentforce Voice Using Real-Time Streaming

You no longer need a dedicated static phone number or a SIP trunk configuration to route calls to your voice-enabled agent. With Real-Time Streaming, Amazon Connect can stream call audio directly to Agentforce over a WebSocket connection.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions, and [Salesforce Voice add-ons](https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&type=5&language=en_US).

**When:** This feature will be available on October 16, 2026.

**How:** Create a Messaging channel for Agentforce Voice and select the Real-Time Streaming communication protocol. Then configure AWS access and authentication to connect your Amazon Connect instance to Agentforce.

#### See Also

- [_Salesforce Help_: Configure Channel and Telephony Settings for Real-Time Streaming](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_realtime_streaming_channel_and_telephony_settings.htm&language=en_US)