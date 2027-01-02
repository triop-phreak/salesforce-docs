---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc3ce76ab9d4f00d01b727c4affff9f8e2e358c91870d055221243a946482f06
title: Aura Events for Enhanced Messaging
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/events/sforce-api-console-lightning-messaging-events.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-messaging-events.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6631dd7b5f4893a300314a72125eb3495c88316907b8902303ef97cba838e630
products:
  - Service Cloud
---

# Aura Events for Enhanced Messaging

JavaScript can be executed when certain types of events occur in a console, such as when a user closes a tab. A few events are specific to Messaging. These events apply to Aura components in Lightning Experience only.

-   **[lightning:conversationAgentSend](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-messaging-conversationagentsend.md)**  


    Messaging event triggered when an agent sends a message through the Salesforce console. This method intercepts the message before it’s sent to the chat visitor. This event is also triggered when using Enhanced Messaging channels. To work with Enhanced Messaging channels, the session must be active and the Enhanced Conversation Component must be visible on the page.

-   **[lightning:conversationChatEnded](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-messaging-conversationchatended.md)**  


    Messaging event triggered when an active chat ends or an agent leaves a chat conference. This event is also triggered when using Enhanced Messaging channels. To work with Enhanced Messaging channels, the session must be active and the Enhanced Conversation Component must be visible on the page.

-   **[lightning:conversationNewMessage](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-messaging-conversationnewmessage.md)**  


    Messaging event triggered when the customer sends a new message. In Enhanced Messaging channels, this event is triggered only for text messages. This event is not triggered for messages with files or rich content. To work with Enhanced Messaging channels, the session must be active and the Enhanced Conversation Component must be visible on the page.


