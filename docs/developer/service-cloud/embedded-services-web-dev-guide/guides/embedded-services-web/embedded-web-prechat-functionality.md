---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e7f5f713abeebf801074294d5cdeb61b105a537cca403444a7e4cf9da03cc66
title: Expand the Pre-Chat Stage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/embedded-services-web-dev-guide/guides/embedded-services-web/embedded-web-prechat-functionality.md
canonical_url: https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/embedded-web-prechat-functionality.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c1c75542c82928a479980f58a98a8ff3ea7735dbc16e9dc7867a02176bd3b66
products:
  - Service Cloud
---



# Expand the Pre-Chat Stage

Before starting a conversation with your customer at the pre-chat stage, consider adding customized invitations that appear on your website. Improve the pre-chat page or create a snippet settings file for greater flexibility and to provide more information to agents.

**important:** The legacy chat product is in maintenance-only mode, and we won't continue to build new features. You can continue to use it, but we no longer recommend that you implement new chat channels. Instead, you can modernize your customer communication with [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5). Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time.


-   **[Enhance the Pre-Chat Page for Embedded Chat](https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-prechat.md)**  


    Pass nonstandard pre-chat details, set up direct-to-button routing, and enable pre-chat fields to fill automatically for logged-in customers.

-   **[Set Up and Customize an Automated Invitation](https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-customize-chat-invitation.md)**  


    Connect an automated chat invitation with your Embedded Service deployment to proactively invite your customers to start a chat with an agent. Your invitation can slide, fade, or appear anywhere on the page based on the criteria you selected in setup. You can also use your own HTML and CSS to make it match your company’s branding. Upgrade your code snippet to version 4.0 to use invitations.

-   **[Get Chat Event Notifications](https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-chat-events.md)**  


    Set up notifications when certain chat events are triggered. Subscribe to these particular events by calling to `embedded_svc.addEventHandler` in your Embedded Chat code snippet.

-   **[Create a Snippet Settings File for an Experience Site](https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-snippet-settings-file.md)**  


    Take your snippet-only settings like extra pre-chat configuration or direct-to-button routing to your Experience site. Create a JavaScript file and upload it as a static resource that you reference in your Embedded Chat component settings.

-   **[Add Mobile Accessibility for Chat](https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/embedded-web-mobile-access.md)**  


    Provide an accessible Embedded Chat experience on your website for mobile customers.


