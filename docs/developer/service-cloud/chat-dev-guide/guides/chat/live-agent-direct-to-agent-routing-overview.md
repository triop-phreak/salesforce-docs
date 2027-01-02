---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 523f3b77c265abef59d2eab4468fef9c7dc377fc0ec7b5008efd962197ae98e6
title: Set Up Direct-to-Agent Chat Routing with the Deployment APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-direct-to-agent-routing-overview.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-direct-to-agent-routing-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e571fd9ef0160c7dddc13a621717a8df715dc7806a111122419c226b34c90a48
products:
  - Service Cloud
---

# Set Up Direct-to-Agent Chat Routing with the Deployment APIs

You can route chats that originate from a specific button or invite to a specific agent by editing a few parameters in the Chat Deployment API. You can set chats to fallback to another button or queue if the specified agent isn’t available.

**important:** The legacy chat product is scheduled for retirement on February 14, 2026, and is in maintenance mode until then. During this phase, you can continue to use chat, but we no longer recommend that you implement new chat channels. To avoid service interruptions to your customers, migrate to [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5) before that date. Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time. Learn about chat retirement in [Help](https://help.salesforce.com/s/articleView?id=001790618&type=1).

Direct-to-agent routing lets your agents provide visitors with a way to contact them directly. This is useful when a visitor’s issue requires a follow-up conversation, because the agent can provide a direct-to-agent link that ensures the visitor won’t have to start over with a new agent.

-   **[Direct-to-Agent Routing with the Deployment APIs](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-direct-to-agent-with-deployment-api.md)**  


    You can set up direct-to-agent routing that lets you to route chats from a specific button to a single agent.

-   **[Fallback Routing in Pre-Chat Forms](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-direct-to-agent-fallback-in-prechat-form.md)**  


    Set fallback routing rules in pre-chat forms in case the agent specified for direct-to-agent routing isn’t available when a chat is received.


