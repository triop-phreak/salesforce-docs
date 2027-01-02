---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 044e84461b263f441e964f3a750276e8495f81348b809d427fd58ed784cad5ae
title: Find and Create Records Automatically with the Pre-Chat APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-creating-records-prechat.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-prechat.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d146378665d274a6e931a93d3729fb2e427606ad2b2984434329a1989043a7d0
products:
  - Service Cloud
---

# Find and Create Records Automatically with the Pre-Chat APIs

Use the Pre-Chat API to search for or create customer records automatically when a customer completes a pre-chat form.

**important:** The legacy chat product is scheduled for retirement on February 14, 2026, and is in maintenance mode until then. During this phase, you can continue to use chat, but we no longer recommend that you implement new chat channels. To avoid service interruptions to your customers, migrate to [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5) before that date. Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time. Learn about chat retirement in [Help](https://help.salesforce.com/s/articleView?id=001790618&type=1).

-   **[findOrCreate.map](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-prechat-api-map.md)**  


    Use the `findOrCreate.map` method to search for or create records that contain specific customer details.

-   **[findOrCreate.saveToTranscript](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-prechat-api-savetotranscript.md)**  


    Use the findOrCreate.saveToTranscript method to find or create a record and save it to the chat transcript associated with the chat.

-   **[findOrCreate.showOnCreate](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-prechat-api-showoncreate.md)**  


    Use the `findOrCreate.showOnCreate` method to find or create a record and automatically open it in a subtab in the Salesforce console.

-   **[findOrCreate.linkToEntity](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-prechat-api-linktoentity.md)**  


    Use the findOrCreate.linkToEntity method to link the record you found or created to another record type.

-   **[findOrCreate.displayToAgent](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-prechat-api-displaytoagent.md)**  


    Use the `findOrCreate.displayToAgent` method to specify which pre-chat details will be displayed to agents for incoming chats in the widget and in the Details tab when they receive a chat request.

-   **[Find and Create Records Pre-Chat API Code Sample](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-prechat-code-sample.md)**  


    Test and preview how to automatically create records when a customer completes a pre-chat form using this code sample.


