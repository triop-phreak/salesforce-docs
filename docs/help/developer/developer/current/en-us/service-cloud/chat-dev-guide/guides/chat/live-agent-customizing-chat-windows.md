---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7548a1c9b430a6ec1ac15cc991c8ff659814d24933df52bc545c5872c9fc11e
title: Implement a Custom Chat Window Using Visualforce
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-customizing-chat-windows.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-customizing-chat-windows.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f199fc4fce56b54df48cb07b42757805b27ad6cfcdc43f13a9708a4281ea094
products:
  - Service Cloud
---

# Implement a Custom Chat Window Using Visualforce

Chat windows are what visitors use to exchange messages with support agents. Each of your Chat deployments includes a chat window. You can create a customized chat window by using Visualforce, and you can add styling and functionality with HTML, CSS, and JavaScript.

**important:** The legacy chat product is scheduled for retirement on February 14, 2026, and is in maintenance mode until then. During this phase, you can continue to use chat, but we no longer recommend that you implement new chat channels. To avoid service interruptions to your customers, migrate to [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5) before that date. Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time. Learn about chat retirement in [Help](https://help.salesforce.com/s/articleView?id=001790618&type=1).

Einstein Bots doesn’t support menus and quick replies in custom Chat windows. To learn more about Einstein Bots Chat channel specifications, see [Deploy Your Bot to Channels](https://help.salesforce.com/articleView?id=service.bots_service_deploy_to_channels.htm&type=5).

Avoid linking to Salesforce CSS stylesheets when you customize your chat window. They aren’t versioned and can change without notice. Instead, we recommend that you use Visualforce components that mimic Salesforce styles instead of directly referencing the stylesheets. That way, you’re always in control of how your chat window looks. See [Using Styles from Salesforce Stylesheets](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_styling_using_salesforce_stylesheets.htm) to lean how to disable our stylesheets.

For more information on using Visualforce, see the [Visualforce Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/).

-   **[Chat Visualforce Components](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-customizing-chat-windows-visualforce-components.md)**  


    Use Visualforce components to customize the appearance and behavior of chat windows.

-   **[Chat Visualforce Components Code Sample](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-visualforce-components-code-sample.md)**  


    Use this code sample to test and preview how Visualforce components can help you customize your chat windows.


