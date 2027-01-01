---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c94f27a802f188bab4eb528de8b90dd5ced75affccec2a0dde6f8b95330cd209
title: Chat Transcripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/live_agent_chat_transcripts.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.live_agent_chat_transcripts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d703aaa9ae773f0f58ebb0adb9f6fbd8c763877ed895bfe08aa9205bb795c53
description: A chat transcript is a record of a chat between a customer and an agent. Salesforce automatically creates a transcript for each chat session.
products:
  - Service Cloud
release: "264"
---
# Chat Transcripts

A chat transcript is a record of a chat between a customer and an agent. Salesforce automatically creates a transcript for each chat session.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_important.png)

Important

Legacy Chat will be retired on February 14, 2026. To avoid service interruptions to your end users, switch to enhanced Chat (formerly Messaging for In-App and Web). Enhanced Chat offers many of the legacy Chat [features that you love](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&language=en_US) plus asynchronous conversations that can be picked back up at any time. Learn about migrating in [Help](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&type=5&language=en_US) and [Trailhead](https://trailhead.salesforce.com/content/learn/modules/migrating-from-legacy-chat-to-enhanced-chat).

When a chat ends successfully by a customer or an agent, the chat transcript is created as soon as the agent closes the chat window and any related tabs. When you’re using Omni-Channel routing, the chat transcript is created when the chat’s requested by a visitor.

You can associate a transcript with cases, accounts, contacts, and leads, or you can link it to other objects.

If you have the correct permissions, you can create, view, edit, or delete chat transcripts, just like other record types in Salesforce. However, chat transcripts are meant to provide a paper trail for the chats between your agents and customers, so we don't recommend tampering with these records in most cases. With Live Agent routing, it can take up to 30 minutes to create the transcript if a chat is disconnected or experiences another error.

To be transparent with your customers, you can let them know what we do with chat transcripts in the auto-greeting shown when an agent accepts a customer’s chat request. Here are a few sample greetings:

Thanks for chatting. Agent {name} joined the conversation. Just so you know, we may record and track conversations to help improve your experience.

Before we get started, note that your conversations may be stored for quality, training, or other purposes.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_important.png)

Important This article isn’t legal advice. To make sure that you address any compliance considerations with respect to the storage or use of messaging transcripts, check with your legal counsel.

- **[Chat Transcript Fields](https://help.salesforce.com/s/articleView?id=service.live_agent_transcript_fields.htm&release=264.0.0&type=5)**  
    Chat transcript fields help you track information about your agents’ chats with customers.
- **[Chat Transcript Events](https://help.salesforce.com/s/articleView?id=service.live_agent_transcript_events.htm&release=264.0.0&type=5)**  
    Live chat transcript events automatically track events that occur between your agents and customers during chats.