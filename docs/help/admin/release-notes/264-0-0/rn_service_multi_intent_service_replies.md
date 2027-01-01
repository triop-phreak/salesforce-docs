---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f3b3f5a7f1ab596145f0ba4de24a26d54120b7a7951f4c5eead26e76ae46cd1
title: Reply to Every Question in a Message with Multi-Intent Service Replies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_service_multi_intent_service_replies.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_service_multi_intent_service_replies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0fa4ef5dea0809abb8e1a592087043a7f61b17479472960718ca7d29fb6881cc
description: When a customer message asks more than one question, Service Replies now detects multiple intentions in that customer message, then shows a separate grounded reply for each one. Previously, search queries built from the whole service conversation blended multiple intentions, or answered only the most pertinent question.
products:
  - Cross Cloud
release: "264"
---
# Reply to Every Question in a Message with Multi-Intent Service Replies

When a customer message asks more than one question, Service Replies now detects multiple intentions in that customer message, then shows a separate grounded reply for each one. Previously, search queries built from the whole service conversation blended multiple intentions, or answered only the most pertinent question.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with the Agentforce for Service add-on, or the Agentforce 1 Service Edition.

**When:** Multi-Intent Detection becomes available only after Salesforce activates it in your org. If you don't see the Enable Multi-Intent Detection toggle in Setup, contact your Salesforce account team to confirm activation.

**How:** In Setup, go to **Service** > **Service Cloud Einstein** > **Einstein Reply Recommendations**. Turn on Multi-Intent Detection, then save your changes. The setting stays off until you enable it, so your service reps keep the current reply behavior. After you turn it on, each suggested reply includes an intent label.

Messaging, including Service Replies in Agentforce Service Assistant, shows one grounded reply for each of the top two intents, plus one contextual reply. If no intent returns a grounded reply, messaging shows the contextual reply only.