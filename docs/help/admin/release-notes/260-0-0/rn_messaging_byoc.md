---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2fe51d00fe8c7e54e45214d0cfa9e573545520e4788733a6f2dbbe7682e5b860
title: Bring Your Own Channel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_messaging_byoc.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_messaging_byoc.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f310efd64fe3dfbaf54b571c2cad553b066372acdfafb8f74ae49e2f34b45c8
description: Improve the experience for reps and messaging end users by exploring the latest enhancements and updates for Bring Your Own Channel for Messaging and Bring Your Own Channel for Contact Center as a Service (CCaaS).
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Bring Your Own Channel

Improve the experience for reps and messaging end users by exploring the latest enhancements and updates for Bring Your Own Channel for Messaging and Bring Your Own Channel for Contact Center as a Service (CCaaS).

- **[Improve Security in Bring Your Own Channel by Migrating to an External Client App](https://help.salesforce.com/s/articleView?id=release-notes.rn_messaging_byoc_eca.htm&release=260&type=5)**  
    External client apps (ECAs) are the next generation of connected apps, designed to improve security and address packaging and distribution issues. While existing connected apps for Bring Your Own Channel integrations will continue to work, you won’t be able to create new connected apps without first requesting the ability from Salesforce Support starting with Spring ’26. This step is part of a Salesforce plan to eventually replace connected apps with ECAs. Consider migrating to an external client app for Bring Your Own Channel.
- **[Maintain Service for Your Bring Your Own Channel Integration by Migrating Settings Fields](https://help.salesforce.com/s/articleView?id=release-notes.rn_messaging_byoc_bitvector.htm&release=260&type=5)**  
    To improve the scalability of Bring Your Own Channel messaging services, we implemented changes to event-driven settings fields in the ConversationChannelDefinition and CustomMsgChannel objects. New fields are available in Winter ’26 (API version 65.0), and old fields are removed in Spring ’26 (API version 66.0). These are breaking changes.
- **[Increase Rep Efficiency by Ending or Inactivating Messaging Sessions from Your Partner System](https://help.salesforce.com/s/articleView?id=release-notes.rn_messaging_byoc_messagingsession_api.htm&release=260&type=5)**  
    Use the End or Inactivate a Messaging Session API to quickly end or suspend a messaging session, regardless of whether the action is initiated by a messaging end user or your partner system. Reps receive a status notification when a session is ended or inactivated. This allows them to start After Conversation Work (ACW) if enabled and move on to the next session faster.