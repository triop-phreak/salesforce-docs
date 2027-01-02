---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ba6674df0f01a75bb8ac2f7247434aff650e064c6cb65eaed29f2254978cee2
title: Monitor Chat Activity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-rest/guides/chat-rest/live-agent-rest-monitor-chat-activity-requests.md
canonical_url: https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-monitor-chat-activity-requests.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32b060e8fc9f73f7f096119c279d2cb99b9b899dae6b687de498400fba4e7aab
products:
  - Service Cloud
---

# Monitor Chat Activity

Chat requests indicate when certain activities occurred during a chat session.

-   **[ChasitorNotTyping](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-chasitornottyping.md)**  


    Indicates that the chat visitor is not typing in the chat window.

-   **[ChasitorSneakPeek](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-chasitorsneakpeek.md)**  


    Provides a chat visitor's message that was viewable through Sneak Peek.

-   **[ChasitorTyping](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-chasitortyping.md)**  


    Indicates that a chat visitor is typing a message in the chat window.

-   **[ChatEnd](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-chatend.md)**  


    Indicates that a chat visitor has ended the chat.

-   **[ChasitorIdleTimeoutWarningEvent](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-chasitoridletimeoutwarningevent.md)**  


    Informs the server when a warning is shown or cleared so that a transcript event can be created.

-   **[ChatMessage](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-chatmessage-request.md)**  


    Returns the body of the chat message sent by the chat visitor.

-   **[CustomEvent](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-customevent-request.md)**  


    Indicates a custom event was sent from the chat visitor during the chat.

-   **[Messages](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-messages.md)**  


    Returns all messages that were sent between agents and chat visitors during a chat session.

-   **[MultiNoun](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-multinoun.md)**  


    Batches multiple POST requests together if you're sending multiple messages at the same time.


