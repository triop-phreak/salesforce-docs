---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2cdf343d291602dd83b4b50562346bf88b4630d3c0985ea2574dc093dcfee58
title: Customize Embedded Chat
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/embedded-services-web-dev-guide/guides/embedded-services-web/snapins-web-customize-chat.md
canonical_url: https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-customize-chat.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 82276a3d304f8db85ec9e96e3af8b72348f8b08840affb6a5d769cb3ba12c00c
products:
  - Service Cloud
---



# Customize Embedded Chat

Take full control of the Embedded Chat experience from the static help button to post-chat stages. Use customizable parameters in the code snippet. Expand functionality by passing nonstandard pre-chat details. Set direct-to-button routing and allow pre-chat fields to fill automatically. Implement your own HTML and CSS code and more.

**important:** The legacy chat product is in maintenance-only mode, and we won't continue to build new features. You can continue to use it, but we no longer recommend that you implement new chat channels. Instead, you can modernize your customer communication with [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5). Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time.


Here are the five stages of Embedded Chat to consider when using these developer guidelines.

![Graphic of five stages of Embedded Chat, including static help button, pre-chat, waiting to chat, chat, and post chat.](https://developer.salesforce.com/media/embedded-services-web-dev-guide/Embedded_States_Overview.png)

An additional stage to consider if you’ve activated [offline support](https://help.salesforce.com/articleView?id=snapins_chat_customize_offline_support_form.htm).

![Graphic showing static help button and offline support stages for Embedded Chat.](https://developer.salesforce.com/media/embedded-services-web-dev-guide/embedded_offline.png)

-   **[Expand the Pre-Chat Stage](https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/embedded-web-prechat-functionality.md)**  


    Before starting a conversation with your customer at the pre-chat stage, consider adding customized invitations that appear on your website. Improve the pre-chat page or create a snippet settings file for greater flexibility and to provide more information to agents.

-   **[Boost Chat Stage](https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/embedded-web-boost-chat.md)**  


    Your customer is chatting with an agent at the chat stage. Consider adding chat event notifications and custom chat events to improve the agent view of their needs.

-   **[Add Special APIs](https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/embedded-web-special-apis.md)**  


    Embedded Chat can be customized across several chat stages, for example, the Start, End and Clear or the Bootstrap APIs.


