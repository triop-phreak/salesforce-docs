---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 468c3f4c7de33970100d7154b6196e429ca1df9f259519a207d3288b80891b7a
title: Chat REST API Resources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-rest/guides/chat-rest/live-agent-rest-api-requests.md
canonical_url: https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-api-requests.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88f81c1c7d09854fe9b824b4a7e9f38832399cc46ce800fe1d3360b4b83fd520
products:
  - Service Cloud
---



# Chat REST API Resources

To perform a POST or GET request, create and send an HTTP request with the appropriate parameters or request body.

**note:** The legacy chat product is scheduled for retirement on February 14, 2026, and is in maintenance mode until then. During this phase, you can continue to use chat, but we no longer recommend that you implement new chat channels. To avoid service interruptions to your customers, migrate to [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5). Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time. Learn about chat retirement in [Help](https://help.salesforce.com/s/articleView?id=001790618&type=1).


The Chat REST API requests let you begin new chat sessions between agents and chat visitors and monitor the chat activity that occurs.

-   **[Create a Chat Session](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-create-agent-session.md)**  


    To create a new Chat session, you must call the `SessionId` request.

-   **[Create a Chat Visitor Session](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-create-visitor-session.md)**  


    To create or reestablish a chat visitor session using the Chat REST API, you must make certain requests.

-   **[Monitor Chat Activity](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-monitor-chat-activity-requests.md)**  


    Chat requests indicate when certain activities occurred during a chat session.

-   **[Customize the Chat Visitors’ Experience](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-implement-chat-visitor-experience-requests.md)**  


    With the Chat visitor REST API resources, you can establish your chat visitors’ experience with Chat in custom mobile applications.


