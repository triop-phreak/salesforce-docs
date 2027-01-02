---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a28603210ce5c06964dfe8ce10017fb2196536578d6b97ea38ebb11a7649c495
title: Prerequisites
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-dev-guide-requirements.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-dev-guide-requirements.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 293586ef9d148cafb1164c5071954e3a79c6515c8ffc5e69e0e803aba93c7c7c
products:
  - Service Cloud
---

# Prerequisites

**important:** The legacy chat product is scheduled for retirement on February 14, 2026, and is in maintenance mode until then. During this phase, you can continue to use chat, but we no longer recommend that you implement new chat channels. To avoid service interruptions to your customers, migrate to [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5) before that date. Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time. Learn about chat retirement in [Help](https://help.salesforce.com/s/articleView?id=001790618&type=1).

Before you customize Chat, make sure:

-   Chat is enabled in your organization.
-   Your administrator has granted you a Chat feature license. Although you can customize the product without a feature license, having one will allow you to access and test your customizations.
-   You've created a Salesforce site and uploaded images as static resources for your chat buttons and windows. If you plan to customize Chat without using a Salesforce site, skip this step.

**note:** When using a Salesforce site for Chat custom chat pages, avoid using the path “/liveagent” in the URL. This path sometimes causes errors with the incoming and outgoing chat notification sounds, so agents will be unable to hear their chat updates.

