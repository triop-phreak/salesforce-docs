---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0f0952f67b1aacd558fa0b02b30af6826ce099c012a9c7392c11bfc2ef3c03a
title: Create a Chat Visitor Session
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-rest/guides/chat-rest/live-agent-rest-create-visitor-session.md
canonical_url: https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-create-visitor-session.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1222d33b0a132aed3da7fd9ae50d66a4eb124a3de62f4c258f99bfc9fb92c698
products:
  - Service Cloud
---

# Create a Chat Visitor Session

To create or reestablish a chat visitor session using the Chat REST API, you must make certain requests.

-   **[ChasitorInit](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-chasitorinit.md)**  


    Initiates a new chat visitor session. The `ChasitorInit` request is always required as the first POST request in a new chat session.

-   **[ReconnectSession](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-reconnectsession.md)**  


    Reconnect a customer’s chat session on a new server if the session is interrupted and the original server is unavailable.

-   **[ChasitorResyncState](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-chasitorresyncstate.md)**  


    Reestablishes the chat visitor's state, including the details of the chat, after a ReconnectSessionrequest is completed.


