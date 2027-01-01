---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17025250d3feb6f5fb355474148493f2d8304fb270b154df50618631f3b29107
title: Index Conversation Transcripts with Intelligent Chunking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2026_winter_intelligent_chunking.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_winter_intelligent_chunking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0c2e8675ac88e1ca612477a0b9cc8126c9bf1ef8e940e9b1febc2b819042a76
description: Use conversation-based chunking in Data 360 to index conversation transcripts so your AI agents retrieve accurate responses. This chunking strategy groups all messages within a single conversation and preserves rich context within each chunk. Previously, conversation-based chunking was available only with audio and video files.
products:
  - Cross Cloud
release: "264"
---
# Index Conversation Transcripts with Intelligent Chunking

Use conversation-based chunking in Data 360 to index conversation transcripts so your AI agents retrieve accurate responses. This chunking strategy groups all messages within a single conversation and preserves rich context within each chunk. Previously, conversation-based chunking was available only with audio and video files.

**Where:** This change applies to Data 360 in Enterprise, Performance, Unlimited, and Developer editions.

**When:** This feature is available starting in October 2026.

**How:** Ingest conversation transcripts into Data 360 as data model objects (DMOs). Select a conversation-based chunking strategy when you create a search index configuration on the conversation transcript DMO. Select **Group By** and **Order By** fields to order and group messages from individual conversations into chunks for optimal responses.