---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57771ec5717fcfbf271c82a25c98936cf4b8ae4732c39cf39e476cd38bbf8809
title: Aura Methods for Enhanced Messaging in Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/conversationtoolkitapi/sforce-api-console-methods-enhanced-lightning-conversationtoolkitapi.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-methods-enhanced-lightning-conversationtoolkitapi.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5965a631663ffd02eb021e34fdcfff76b54a4ded46626a85ed202df044890e71
products:
  - Service Cloud
---

# Aura Methods for Enhanced Messaging in Lightning Experience

Enable your developers to customize the agent experience by allowing custom components to interact with the Enhanced Conversation Component. These methods apply to Aura components in Lightning Experience only.

Use Enhanced Messaging methods when:

-   The methods are invoked within the page context of the Enhanced Messaging session.
-   The Enhanced Messaging session is active.
-   The Enhanced Conversation Component is visible on the page.

These methods apply to Aura components in Lightning Experience only.

-   **[endChat() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/conversationtoolkitapi/sforce-api-console-lightning-endchat.md)**  


    Ends a chat in which an agent is currently engaged. This method works only in Lightning console apps.

-   **[getChatLog() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/conversationtoolkitapi/sforce-api-console-lightning-messaging-getchatlog.md)**  


    Returns the chat log of an Enhanced Messaging chat associated with a specific recordId. This method works only in Lightning console apps.

-   **[sendMessage() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/conversationtoolkitapi/sforce-api-console-lightning-sendmessage.md)**  


    Sends a new chat message from the agent to a chat with a specific chat key. This method works only in Lightning console apps.

-   **[setAgentInput() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/conversationtoolkitapi/sforce-api-console-lightning-setagentinput.md)**  


    Sets the text in the agent's text box while showing typing indicators. This method works only in Lightning console apps.


