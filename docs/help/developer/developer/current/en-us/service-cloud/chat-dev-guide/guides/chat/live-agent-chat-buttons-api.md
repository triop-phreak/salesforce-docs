---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b80e4c87d9069cfe32eb12f442cfff72f268e03dc0e165f32b763ddb31aacd53
title: Customize Chat Buttons with the Deployment APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-chat-buttons-api.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-chat-buttons-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 666b7df7dcee67cf41716412d2d5895ab7041b1ee55fa3d1af50cfe5788bd009
products:
  - Service Cloud
---

# Customize Chat Buttons with the Deployment APIs

Customize your chat buttons and set how chats start for your customers.

**important:** The legacy chat product is scheduled for retirement on February 14, 2026, and is in maintenance mode until then. During this phase, you can continue to use chat, but we no longer recommend that you implement new chat channels. To avoid service interruptions to your customers, migrate to [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5) before that date. Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time. Learn about chat retirement in [Help](https://help.salesforce.com/s/articleView?id=001790618&type=1).

Each chat button includes code that you place on your website to let customers start a chat. Chat automatically handles the button's availability based on your agents’ availability and your org's settings. It also handles starting the chat request from the button.

Use the following deployment methods to customize your chat buttons and starting chats. You can add any of these methods as additional scripts within the code that’s automatically generated when you create a deployment.

-   **[showWhenOnline](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-chat-buttons-api-showwhenonline.md)**  


    Use the `showWhenOnline` method to specify what customers see when a particular button is online.

-   **[showWhenOffline](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-chat-buttons-api-showwhenoffline.md)**  


    Use the `showWhenOffline` method to specify what customers see when a particular button is offline.

-   **[addButtonEventHandler](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-chat-buttons-api-addbuttoneventhandler.md)**  


    Use the `addButtonEventHandler` method to define a chat button’s behavior when certain events occur. Available in API versions 28.0 and later

-   **[startChat](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-launching-chat-request-api-startchat.md)**  


    Use the `startChat` method to request a chat from a button in a new window.

-   **[startChatWithWindow](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-launching-chat-request-api-startchatwithwindow.md)**  


    Use the `startChatWithWindow` method to request a chat from a button using the name of a window.

-   **[Corresponding Calls for Chat Buttons](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-startchat-invocations.md)**  


    Make sure your chats start correctly by aligning your calls when using buttons, direct-to-agent, and agent with fallback-to-button.


