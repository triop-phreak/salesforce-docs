---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2341cbf4f011efa18ac09fe5b8974f370148c3ee397cca8b1341bedfb2441c17
title: Customize Deployments with the Deployment APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-customizing-deployments.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-customizing-deployments.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31fdd8ea4ba91423c9c1923ac5980527bb69e4950d21312135fbbaf6a4f5cff0
products:
  - Service Cloud
---

# Customize Deployments with the Deployment APIs

Customize deployments using the Chat Deployment API.

**important:** The legacy chat product is scheduled for retirement on February 14, 2026, and is in maintenance mode until then. During this phase, you can continue to use chat, but we no longer recommend that you implement new chat channels. To avoid service interruptions to your customers, migrate to [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5) before that date. Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time. Learn about chat retirement in [Help](https://help.salesforce.com/s/articleView?id=001790618&type=1).

A deployment is a place on your company’s website that’s enabled for Chat. A deployment consists of a few lines of JavaScript that you add to a Web page. Your organization can have a single Chat deployment or multiple deployments. For example, if you have a single service center that supports multiple websites, creating a separate deployment for each site enables you to present multiple chat windows to your visitors. Each deployment includes a chat window, which visitors use to chat with support agents.

The Deployment API is a JavaScript-based API that lets you customize your deployments to specify back-end functionality.

-   **[Create Deployments](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-new-deployments.md)**  


    Create a deployment to host Chat on your website. Each deployment includes a chat window, which visitors use to chat with support agents.

-   **[Log Deployment Activity with the Deployment APIs](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-logging-api.md)**  


    Log the activity that occurs in a particular deployment.

-   **[Customize Your Chat Window with the Deployment APIs](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-customizing-chat-window-api.md)**  


    Customize the dimensions of your customer-facing chat windows. This doesn’t apply for mobile-based browsers.

-   **[Customize Chat Buttons with the Deployment APIs](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-chat-buttons-api.md)**  


    Customize your chat buttons and set how chats start for your customers.

-   **[Find and Create Records Automatically with the Deployment APIs](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records.md)**  


    Use the Deployment API to search for or create Salesforce records—like a case, contact, account, or lead—automatically when an agent begins a chat with a customer.

-   **[Customize Automated Chat Invitations with the Deployment APIs](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-automated-chat-invitations-api.md)**  


    Customize automated chat invitations that appear to customers on your website.

-   **[Deployment API Code Sample](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-deployment-api-code-sample.md)**  


    Test and preview how the Deployment API can help you customize your deployments.


