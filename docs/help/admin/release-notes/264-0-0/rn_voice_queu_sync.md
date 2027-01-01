---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca60c96d2766f9b5ac50bc7530352359b29d01d9af5d7369170a8f9b417d80f8
title: Sync All Amazon Connect Queue Types to Your Contact Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_voice_queu_sync.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_voice_queu_sync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b08108c5f755a040032f234b9252c43aba375bc1cd2903c2579cf917db7cbf4c
description: Configure and sync voice-only, messaging-only, and mixed (voice and messaging) Amazon Connect queues to contact center groups. When you add, update, or remove queues, channel mapping automatically enables or removes the appropriate voice and chat channels. Use contact center version 22.0 or later for messaging queue support. Previously, queue sync enabled only voice channels, which could leave chat channels orphaned and cause inconsistent routing profiles.
products:
  - Cross Cloud
release: "264"
---
# Sync All Amazon Connect Queue Types to Your Contact Center

Configure and sync voice-only, messaging-only, and mixed (voice and messaging) Amazon Connect queues to contact center groups. When you add, update, or remove queues, channel mapping automatically enables or removes the appropriate voice and chat channels. Use contact center version 22.0 or later for messaging queue support. Previously, queue sync enabled only voice channels, which could leave chat channels orphaned and cause inconsistent routing profiles.

**Where:** This change is available in Salesforce orgs with these [telephony models](https://help.salesforce.com/s/articleView?id=service.voice_telephony_models.htm&language=en_US&type=5).

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony from Amazon Connect

[View supported editions for Salesforce Voice](https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&language=en_US&type=5).

#### See Also

- [_Salesforce Help_: Messaging Queue Support for Amazon Connect Contact Center Groups (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=service.voice_messaging_queue_sync.htm&language=en_US)