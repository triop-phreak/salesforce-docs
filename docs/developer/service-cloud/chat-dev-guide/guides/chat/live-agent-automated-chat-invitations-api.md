---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52c217405feb505c4cdc373a191d7d55beff99793abf3991d26a3779063447e8
title: Customize Automated Chat Invitations with the Deployment APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-automated-chat-invitations-api.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-automated-chat-invitations-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5cbb5c8f3e3b7bc1121d5b698ee2081fa717d456ac126c549c89f1e8ccaeafc1
products:
  - Service Cloud
---

# Customize Automated Chat Invitations with the Deployment APIs

Customize automated chat invitations that appear to customers on your website.

**important:** The legacy chat product is scheduled for retirement on February 14, 2026, and is in maintenance mode until then. During this phase, you can continue to use chat, but we no longer recommend that you implement new chat channels. To avoid service interruptions to your customers, migrate to [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5) before that date. Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time. Learn about chat retirement in [Help](https://help.salesforce.com/s/articleView?id=001790618&type=1).

Use the following deployment methods to customize your automated chat invitations.

-   **[setCustomVariable](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-automated-chat-invitations-api-setcustomvariable.md)**  


    Use the `setCustomVariable` method to create customized criteria in your sending rules that must be met in order for your automated invitation to be sent to customers.

-   **[rejectChat](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-automated-chat-invitations-api-rejectchat.md)**  


    Use the `rejectChat` method to reject and retract an invitation that’s been sent to a customer.

-   **[addButtonEventHandler](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-automated-chat-invitations-api-addbuttoneventhandler.md)**  


    Use the `addButtonEventHandler` method to define an automated invitation’s behavior when certain events occur.

-   **[Automated Chat Invitation Code Sample](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-automated-chat-invitations-code-sample.md)**  


    Test and preview how automated chat invitations can work on your website using this code sample.


