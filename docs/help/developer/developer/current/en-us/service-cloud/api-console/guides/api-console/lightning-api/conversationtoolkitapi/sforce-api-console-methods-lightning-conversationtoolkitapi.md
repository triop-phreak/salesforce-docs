---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d083e1f54316cf6230412bb8fc77a8c2a3d07240f2bc7f76d640cdd0d2caa3d
title: Methods for Chat in Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/conversationtoolkitapi/sforce-api-console-methods-lightning-conversationtoolkitapi.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-methods-lightning-conversationtoolkitapi.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 360d263161e6dd48f6c48441268dab0ed79a7c01c2252d61e64624ff7668ae2e
products:
  - Service Cloud
---

# Methods for Chat in Lightning Experience

Let customers chat with your agents on your web page.

Connect with customers or website visitors in real time through Web-based chat.

**important:** The legacy chat product is in maintenance-only mode, and we won't continue to build new features. You can continue to use it, but we no longer recommend that you implement new chat channels. Instead, you can modernize your customer communication with [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5). Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time. For Lightning Console JavaScript API, use [Aura Methods for Enhanced Messaging in Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-methods-enhanced-lightning-conversationtoolkitapi.md).

-   **[endChat() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/conversationtoolkitapi/sforce-api-console-lightning-endchat.md)**  


    Ends a chat in which an agent is currently engaged. This method works only in Lightning console apps.

-   **[getChatLog() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/conversationtoolkitapi/sforce-api-console-lightning-getchatlog.md)**  


    Returns the chat log of a chat associated with a specific recordId. This method works only in Lightning console apps.

-   **[sendCustomEvent() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/conversationtoolkitapi/sforce-api-console-lightning-sendcustomevent.md)**  


    Sends a custom event to the client-side chat window for a chat with a specific chat key. This method works only in Lightning console apps.

-   **[sendMessage() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/conversationtoolkitapi/sforce-api-console-lightning-sendmessage.md)**  


    Sends a new chat message from the agent to a chat with a specific chat key. This method works only in Lightning console apps.


