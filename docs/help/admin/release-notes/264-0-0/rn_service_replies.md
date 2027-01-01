---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 509062955f273730122532ca1943277af95b305aae3b2ca0f94fb83ca47049b5
title: Service Replies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_service_replies.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_service_replies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce51f2a4cf9c00f5b1a09f5ecc20b004f57e6d52d1bf528b0b62cfe7c4d905fe
description: Service Replies now detects up to two intents in one customer message, then shows a separate grounded reply for each intent that finds a knowledge article.
products:
  - Cross Cloud
release: "264"
---
# Service Replies

Service Replies now detects up to two intents in one customer message, then shows a separate grounded reply for each intent that finds a knowledge article.

- **[Pick Up Transferred Chats with Proactive Service Replies](https://help.salesforce.com/s/articleView?id=release-notes.rn_service_proactive_service_replies.htm&release=264.0.0&type=5)**  
    When your service rep accepts a handoff from Agentforce or another service rep, two grounded replies and one contextual reply appear before the customer sends another message. Suggestions draw on the existing transcript and knowledge articles, so the first response continues the conversation.
- **[Reply to Every Question in a Message with Multi-Intent Service Replies](https://help.salesforce.com/s/articleView?id=release-notes.rn_service_multi_intent_service_replies.htm&release=264.0.0&type=5)**  
    When a customer message asks more than one question, Service Replies now detects multiple intentions in that customer message, then shows a separate grounded reply for each one. Previously, search queries built from the whole service conversation blended multiple intentions, or answered only the most pertinent question.