---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1fa61880798e8a94d67534dcadb6c847606dd9cff2a41e5ab657ee42ffd2436a
title: Change the Embedded Chat Window Appearance and Behavior
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/embedded-services-web-dev-guide/guides/embedded-services-web/snapins-web-customize-chat-parameters.md
canonical_url: https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-customize-chat-parameters.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31bced92b4e7cb1b356dcbc885bb1bda0a69564c5ea84721713ad6eba2a9be03
products:
  - Service Cloud
---



# Change the Embedded Chat Window Appearance and Behavior

Set parameters that affect the appearance and behavior of the chat window at specific stages. Customize the pre-chat image background, logo, waiting state image, and your agent avatar and Einstein Bot pictures. Customize the text that appears on the window when chat is loading, when agents are online, and when agents are offline. Set a routing order and load your branded files for custom chat events.

**important:** The legacy chat product is in maintenance-only mode, and we won't continue to build new features. You can continue to use it, but we no longer recommend that you implement new chat channels. Instead, you can modernize your customer communication with [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5). Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time.


-   **[Specify Chat Images](https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-set-chat-images.md)**  


    Use your own images for the pre-chat banner, header logo, waiting state image, and the agent and Einstein Bots avatars. We recommend adding your images in Embedded Service setup, but you can use these settings to override what you created in setup.

-   **[Display the Default Chat Button](https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-display-chat-button.md)**  


    The default chat button connects your customers to the chat window so they can start a chat from your web page. Valid values are `true` and `false`.

-   **[Customize the Online, Offline, and Loading Chat Text](https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-set-chat-text.md)**  


    Set the text that’s displayed to your customers in the chat window when there are agents available, when there aren’t agents available, and when the chat is connecting to an agent. We recommend customizing your labels in Embedded Service setup, but you can use these settings to override what you have in Setup.

-   **[Set a Routing Order](https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-set-routing-order.md)**  


    Set a list of user IDs and button IDs on your Embedded Service deployment to replace the assigned chat button. When a customer requests a chat, it’s routed to the first available user or button in the list.

-   **[Load Files for Custom Chat Events](https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-set-custom-events.md)**  


    Load your own JavaScript and CSS files into Embedded Chat to handle and style custom chat events. Your scripts and styles are loaded only after the agent accepts the chat request.

-   **[Modify the Post-Chat](https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-postchat.md)**  


    After you add a post-chat URL for your chat button, you can specify whether it automatically opens or not. Valid values are `true` and `false`.


