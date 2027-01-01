---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f9c1ff8136aea6c6adf1921a11206c0cf2133574f87e451528686e454956349
title: Save Money by Hiding the Real-Time Translations Preview Bar
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_hide_translation_preview.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_hide_translation_preview.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b35a5321c5c9e1dce23c67dad227d7c235453d6970eb36c68526f3ccf10be378
description: Reduce calls to Agentforce Speech Foundation, each of which can consume flex credits if your free limit is reached, by hiding the Real-Time Translations preview bar. When the bar is hidden, a service rep won’t see a translation preview as they type, but their message will be translated when sent to the end user, calling Agentforce Speech Foundation just once.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Save Money by Hiding the Real-Time Translations Preview Bar

Reduce calls to Agentforce Speech Foundation, each of which can consume flex credits if your free limit is reached, by hiding the Real-Time Translations preview bar. When the bar is hidden, a service rep won’t see a translation preview as they type, but their message will be translated when sent to the end user, calling Agentforce Speech Foundation just once.

**Where:** This applies to Enhanced Chat and Enhanced Messaging. [View required editions](https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&type=5&language=en_US).

**How:** To prevent the translation preview bar from appearing in the agent console, select **Hide translation preview** in the Enhanced Conversation component properties.

#### See Also

- [_Salesforce Help:_ Add Messaging to the Service Console](https://help.salesforce.com/s/articleView?id=service.livemessage_create_console_app.htm&language=en_US)