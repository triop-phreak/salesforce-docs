---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f75f537da29f19ea38c87aaf38c88feecdbc6f8cc5ba22f519c137a97cd30c3b
title: Pick Up Transferred Chats with Proactive Service Replies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_service_proactive_service_replies.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_service_proactive_service_replies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9bcaaacfde26bb2d2d2e025fbf40fd72ba0a70f9063a96f48b3e1c5e9b275a2f
description: When your service rep accepts a handoff from Agentforce or another service rep, two grounded replies and one contextual reply appear before the customer sends another message. Suggestions draw on the existing transcript and knowledge articles, so the first response continues the conversation.
products:
  - Cross Cloud
release: "264"
---
# Pick Up Transferred Chats with Proactive Service Replies

When your service rep accepts a handoff from Agentforce or another service rep, two grounded replies and one contextual reply appear before the customer sends another message. Suggestions draw on the existing transcript and knowledge articles, so the first response continues the conversation.

**Where:** This change applies to Enterprise and Unlimited editions with the Agentforce for Service add-on and the Agentforce 1 Service Edition.

**How:** In Setup, go to **Service** > **Service Cloud Einstein** > **Einstein Reply Recommendations**. Enable the Proactive Service Replies toggle. The setting stays off until you enable it, so your service reps keep the current behavior until then.

After you enable Proactive Service Replies, your service reps see the suggestions in the same replies panel when they accept the conversation. They can send a suggestion, or edit it. The same suggestions appear when assigning a chat from a queue, and when the transcript has existing messages.

Proactive Service Replies consume flex credits. Your existing settings for reply count and grounded or contextual replies still apply.