---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 729ed10a32ba750dc966b99f54bd37fc2607bdf6ad170ddfe51ab43cbb312649
title: Keep Messages with URLs Together in Conversations with AI Agents in Enhanced Chat
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_service_message_urls.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_service_message_urls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b84abf9c485139e959aaa275b0e14856a293fe27c59b68d1e24a4b9b12da4f45
description: Messages that start or end with a URL arrive as a single entry in conversations routed to an AI agent. The URL appears inline and is clickable, without a rich link preview. Previously, Enhanced Chat split these messages into separate text and link preview entries, which an AI agent read as separate inputs and could answer with duplicate or inaccurate responses. Conversations routed to human reps are unchanged. The change applies to messages in both directions, from customers to the AI agent and from the AI agent to customers. Each message appears in one bubble, and the URL opens in a new tab when clicked. Markdown hyperlinks and URLs in the middle of a sentence behave as before.
products:
  - Cross Cloud
release: "264"
---
# Keep Messages with URLs Together in Conversations with AI Agents in Enhanced Chat

Messages that start or end with a URL arrive as a single entry in conversations routed to an AI agent. The URL appears inline and is clickable, without a rich link preview. Previously, Enhanced Chat split these messages into separate text and link preview entries, which an AI agent read as separate inputs and could answer with duplicate or inaccurate responses. Conversations routed to human reps are unchanged. The change applies to messages in both directions, from customers to the AI agent and from the AI agent to customers. Each message appears in one bubble, and the URL opens in a new tab when clicked. Markdown hyperlinks and URLs in the middle of a sentence behave as before.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1 editions. This feature is available for Enhanced Chat v1 and Enhanced Chat v2.