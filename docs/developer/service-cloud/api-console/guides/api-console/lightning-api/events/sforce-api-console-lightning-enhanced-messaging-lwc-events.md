---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9897a8bebfe346f61b6884e167233805dc1a34c53c24ee66ba9bd1c5a06027a5
title: Lightning Web Component Events for Enhanced Messaging
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/events/sforce-api-console-lightning-enhanced-messaging-lwc-events.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-enhanced-messaging-lwc-events.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39de80dd602b4a710f358bf3600767c9503bdea7d850bdf289c29be940000261
products:
  - Service Cloud
---

# Lightning Web Component Events for Enhanced Messaging

JavaScript can be executed when certain types of events occur in a console, such as when a user closes a tab. A few events are specific to Messaging. These events apply to Lightning web components in Lightning Experience only.

**note:** Use only rendered components with the Conversation Toolkit APIs. If you use a component that doesn’t have markup or that operates in the background, the APIs don’t work. The conversation component must also be rendered for the APIs to work.

-   **[lightning__conversationAgentSend](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-messaging-lwc-conversationagentsend.md)**  


    Messaging event triggered when an agent sends a message through the Salesforce console. This method intercepts the message before it’s sent to the chat visitor. This event is also triggered when using Enhanced Messaging channels. To work with Enhanced Messaging channels, the session must be active and the Enhanced Conversation Component must be visible on the page.

-   **[lightning__conversationEnded](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-messaging-lwc-conversationchatended.md)**  


    Messaging event triggered when an active chat ends or an agent leaves a chat conference. This event is also triggered when using Enhanced Messaging channels. To work with Enhanced Messaging channels, the session must be active and the Enhanced Conversation Component must be visible on the page.

-   **[lightning__conversationEndUserMessage](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-events-messaging-lwc-conversationendusermessage.md)**  


    Messaging event triggered when the customer sends a new message. In Enhanced Messaging channels, this event is triggered only for text messages. This event is not triggered for messages with files or rich content. To work with Enhanced Messaging channels, the session must be active and the Enhanced Conversation Component must be visible on the page.


