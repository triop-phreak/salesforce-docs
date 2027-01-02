---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9960da2841abf3beeb29423d9ff71acffcae8215fa6b8609cdb933114d486ecf
title: Direct-to-Agent Routing with the Deployment APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-direct-to-agent-with-deployment-api.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-direct-to-agent-with-deployment-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d86b14bd837f2f16684dba4b39997d5eb8f1d410f3e32ba743f8ce10c4a5da8c
products:
  - Service Cloud
---

# Direct-to-Agent Routing with the Deployment APIs

You can set up direct-to-agent routing that lets you to route chats from a specific button to a single agent.

**important:** The legacy chat product is scheduled for retirement on February 14, 2026, and is in maintenance mode until then. During this phase, you can continue to use chat, but we no longer recommend that you implement new chat channels. To avoid service interruptions to your customers, migrate to [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5) before that date. Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time. Learn about chat retirement in [Help](https://help.salesforce.com/s/articleView?id=001790618&type=1).

Use the following Deployment API methods to set up direct-to-agent routing with fallback routing enabled in case the agent isn’t available for chat.

-   [startChat](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-launching-chat-request-api-startchat.md)
-   [startChatWithWindow](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-launching-chat-request-api-startchatwithwindow.md)
-   [showWhenOnline](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-chat-buttons-api-showwhenonline.md)
-   [showWhenOffline](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-chat-buttons-api-showwhenoffline.md)

-   **[Direct-to-Agent Routing Code Sample](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-direct-to-agent-code-sample.md)**  


    Implement direct-to-agent routing using the Deployment API.


