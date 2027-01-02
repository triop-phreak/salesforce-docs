---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bec8fef7e3999ed8674f2c3d6fa02a65a8447d6dcf9384914670a43704dbc6f5
title: Find and Create Records Automatically with the Deployment APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-creating-records.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: daf08873c985eb238b333887ef6b3710744e37c3c3bc64b498db7e922f8cab15
products:
  - Service Cloud
---

# Find and Create Records Automatically with the Deployment APIs

Use the Deployment API to search for or create Salesforce records—like a case, contact, account, or lead—automatically when an agent begins a chat with a customer.

**important:** The legacy chat product is scheduled for retirement on February 14, 2026, and is in maintenance mode until then. During this phase, you can continue to use chat, but we no longer recommend that you implement new chat channels. To avoid service interruptions to your customers, migrate to [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5) before that date. Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time. Learn about chat retirement in [Help](https://help.salesforce.com/s/articleView?id=001790618&type=1).

You can add any of these methods as additional scripts within the code that’s automatically generated when you create a deployment.

-   **[addCustomDetail](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-customizing-visitor-details-api-addcustomdetail.md)**  


    Use the `addCustomDetail` method to add custom details for each chat visitor.

-   **[findOrCreate](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-api-findorcreate.md)**  


    Use the findOrCreate method to find existing records or create records based on certain criteria.

-   **[setName](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-customizing-visitor-details-api-setname.md)**  


    Use the `setName` method to set the visitor name displayed in the Chat console or the Salesforce console.

-   **[Search for Knowledge Articles with the Deployment APIs](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-knowledge-api.md)**  


    Use the Deployment API to search for Knowledge articles based on the information that a customer provides in a pre-chat form.

-   **[Find and Create Records Deployment API Code Sample](https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-code-sample.md)**  


    Test and preview how automatically creating records can work with your Chat deployments using this code sample.


