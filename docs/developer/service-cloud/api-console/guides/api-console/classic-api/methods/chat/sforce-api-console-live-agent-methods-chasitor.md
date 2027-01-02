---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91485198e0e77e8d2588de48f9cbf0e2bd6d1dfd76ce2dd76db22b67a99d3164
title: Methods for Chat Visitors
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/chat/sforce-api-console-live-agent-methods-chasitor.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-live-agent-methods-chasitor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b65921aeab97d57f2aa0f23e6e14c565c2a0ec69b09284f8a916000df6f86ec
products:
  - Service Cloud
---

# Methods for Chat Visitors

There are a few methods available that you can use to customize the visitor experience for Chat in a custom Visualforce chat window. These methods apply to Salesforce Classic only.

**important:** The legacy chat product is in maintenance-only mode, and we won't continue to build new features. You can continue to use it, but we no longer recommend that you implement new chat channels. Instead, you can modernize your customer communication with [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5). Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time.

-   **[chasitor.addCustomEventListener()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-chasitor-addcustomeventlistener.md)**  


    Registers a function to call when a custom event is received in the chat window. Available in API version 29.0 or later.

-   **[chasitor.getCustomEvents()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-chasitor-getcustomevents.md)**  


    Retrieves a list of custom events that have been received in this chat window during this chat session. Available in API version 29.0 or later.

-   **[chasitor.sendCustomEvent()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-chasitor-sendcustomevent.md)**  


    Sends a custom event to the agent console of the agent who is currently chatting with a customer. Available in API version 29.0 or later.


