---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 866865b9b1a6d9d7174aea0521541f115027d4a14aa602e8d7eb010e3aad9dbc
title: Customize Your Chat Window with the Deployment APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-customizing-chat-window-api.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-customizing-chat-window-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7081dce79a7c0aa2fbf3fcaab4a32627e6d4a03ff64d8a979c6c3bc4cddbd8d5
products:
  - Service Cloud
---

# Customize Your Chat Window with the Deployment APIs

Customize the dimensions of your customer-facing chat windows. This doesn’t apply for mobile-based browsers.

**important:** The legacy chat product is scheduled for retirement on February 14, 2026, and is in maintenance mode until then. During this phase, you can continue to use chat, but we no longer recommend that you implement new chat channels. To avoid service interruptions to your customers, migrate to [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5) before that date. Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time. Learn about chat retirement in [Help](https://help.salesforce.com/s/articleView?id=001790618&type=1).

Use the following deployment methods to customize the height and width of the chat window. You can add either of these methods as additional scripts within the code that’s automatically generated when you create a deployment.

**note:** This isn’t applicable for mobile browsers, where chats open to the full page.

-   **[setChatWindowHeight](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-customizing-chat-window-api-setwindowheight.md)**  


    Use the `setChatWindowHeight` method to customize the height of your chat window.

-   **[setChatWindowWidth](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-customizing-chat-window-api-setwindowwidth.md)**  


    Use the `setChatWindowWidth` method to customize the width of your chat window.


