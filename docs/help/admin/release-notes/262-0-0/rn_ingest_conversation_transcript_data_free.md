---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e883209656c35ef505cc451b8c312674eb865e2f8e54fdb7cec06e9ac987e87a
title: Ingest Conversation Transcript Data into Data 360 for Free
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_ingest_conversation_transcript_data_free.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_ingest_conversation_transcript_data_free.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 142eb0bc42817f80db03a1666971211bda5b01114c0e79d04f644038fcfa580d
description: Reduce your Data 360 costs by ingesting conversation transcript data at no additional credit cost.
products:
  - Cross Cloud
release: "262"
---
# Ingest Conversation Transcript Data into Data 360 for Free

Reduce your Data 360 costs by ingesting conversation transcript data at no additional credit cost.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note As of July 1, 2026, the [Analyze Conversation Transcript Data](https://help.salesforce.com/s/articleView?id=service.conversation_transcript_analyze.htm&type=5&language=en_US) feature ingests enhanced messaging, voice call, and unified messaging transcripts into Data 360 on any schedule without consuming credits. The credit pause applies only to transcript data ingested with the out-of-the-box Analyze Conversation Transcript Data functionality.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note Transcript data ingested through custom implementations of the Ingestion API, webhooks, or other data pipeline methods continues to consume credits as specified in your contract. Subsequent operations on the ingested data also continue to consume credits.

**Where:** This change applies to Agentforce Service in Enterprise, Performance, Unlimited, and Developer editions with the Foundations or Agentforce 1 edition. See [supported editions for messaging](https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&language=en_US&type=5) and [supported editions for voice](https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&language=en_US&type=5).

**When:** This change is available in July 2026.

**How:** Data ingestion through the Analyze Conversation Transcript Data feature is included at no additional credit cost, but subsequent operations on the ingested data continue to consume credits. Salesforce continues to collect metrics on internal data ingestion for conversation transcripts but no longer sends these ingestion metrics to Digital Wallet for billing. New ingestion metrics for this feature no longer appear in Digital Wallet. You can still view historical usage data through July 1, 2026.