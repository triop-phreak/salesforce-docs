---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4fc29abcab150fa5a5e63bd25a16c0cde7e6e7aeeec51514a352f5dd98a0a22d
title: Events for Chat
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/events/sforce-api-console-lightning-liveagent-events.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-liveagent-events.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 665b906c9994406254fdbc5899f7bfbbf31f06e22a6f021edc663d9761650be5
products:
  - Service Cloud
---

# Events for Chat

JavaScript can be executed when certain types of events occur in a console, such as when a user closes a tab. A few events are specific to Chat. These events apply to Lightning Experience only.

**important:** The legacy chat product is in maintenance-only mode, and we won't continue to build new features. You can continue to use it, but we no longer recommend that you implement new chat channels. Instead, you can modernize your customer communication with [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5). Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time. For Lightning Console JavaScript API, use [Lightning Web Component Events for Enhanced Messaging](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-enhanced-messaging-lwc-events.md) or [Aura Events for Enhanced Messaging](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-messaging-events.md).

-   **[lightning:conversationAgentSend](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-liveagent-conversationagentsend.md)**  


    Event triggered when an agent sends a chat message through the Salesforce console. This method does not intercept the message before it’s sent to the chat visitor. This event is also triggered when using Enhanced Messaging channels.

-   **[lightning:conversationChatEnded](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-liveagent-conversationchatended.md)**  


    Event triggered when an active chat ends or an agent leaves a chat conference. This event is also triggered when using Enhanced Messaging channels.

-   **[lightning:conversationCustomEvent](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-liveagent-conversationcustomevent.md)**  


    Event triggered when a custom event occurs during a chat.

-   **[lightning:conversationNewMessage](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-liveagent-conversationnewmessage.md)**  


    Event triggered when the customer sends a new message. This event is also triggered when using Enhanced Messaging channels. To work with Enhanced Messaging channels, the session must be active and the Enhanced Conversation Component must be visible on the page.


