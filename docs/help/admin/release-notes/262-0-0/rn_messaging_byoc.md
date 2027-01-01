---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ed25ed44cfe49481dd2a43556ae668e28bccad439fe3e185acc90599dd1fdbe
title: Bring Your Own Channel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_messaging_byoc.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_messaging_byoc.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e501b6e51685935ecdd7af34412a99ef9e299b5ee96b386f4482ee89b77f4c9
description: Improve the experience for reps and messaging end users by exploring the latest enhancements and updates for Bring Your Own Channel for Messaging and Bring Your Own Channel for Contact Center as a Service (CCaaS).
products:
  - Cross Cloud
release: "262"
---
# Bring Your Own Channel

Improve the experience for reps and messaging end users by exploring the latest enhancements and updates for Bring Your Own Channel for Messaging and Bring Your Own Channel for Contact Center as a Service (CCaaS).

- **[Free Rep Capacity by Closing Agent Work Programmatically](https://help.salesforce.com/s/articleView?id=release-notes.rn_messaging_byoc_close_agentwork.htm&release=262.0.0&type=5)**  
    Prevent work items from being stranded and ensure customer conversations are handled promptly by using a server-side API to close agent work items in Bring Your Own Channel. Previously closing agent work was possible with client-side mechanisms only. This new API frees up rep capacity by inactivating Messaging sessions or skipping After Conversation Work (ACW) if a rep loses connection or closes their browser during a conversation.
- **[Increase Transparency with AI Response Citations](https://help.salesforce.com/s/articleView?id=release-notes.rn_messaging_byoc_citations.htm&release=262.0.0&type=5)**  
    Build trust in AI-generated responses by providing source references in your Bring Your Own Channel outbound messages. Messaging end users can now verify Agentforce Service Agent's answers against knowledge articles or other sources directly within your custom UI. With source links and character offsets in the outbound message payload, partners can render inline markers or a dedicated sources section.
- **[Give Reps After Conversation Work Time Following a Transfer](https://help.salesforce.com/s/articleView?id=release-notes.rn_messaging_byoc_acw.htm&release=262.0.0&type=5)**  
    Give your service reps the time they need to log notes or update records after transferring a conversation. To permit After Conversation Work (ACW) for transfers, configure the Enhanced Conversation component to keep messaging tabs active after a handoff instead of closing automatically.