---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55116a3c63faf210a37e43d899fa4164de6258f2a0ee00a2c00269e41690806f
title: Customize the Chat Visitors’ Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-rest/guides/chat-rest/live-agent-rest-implement-chat-visitor-experience-requests.md
canonical_url: https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-implement-chat-visitor-experience-requests.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e3345b6a240d1dbfd22d33325c6f89484804c8ab8551d55356a882e5e71a92c
products:
  - Service Cloud
---

# Customize the Chat Visitors’ Experience

With the Chat visitor REST API resources, you can establish your chat visitors’ experience with Chat in custom mobile applications.

-   **[Settings](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-settings.md)**  


    Retrieves all settings information about the Chat deployment that's associated with your chat session. The `Settings` request is required as the first request to establish a chat visitor's session.

-   **[Availability](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-availability.md)**  


    Indicates whether a chat button is available to receive new chat requests.

-   **[Breadcrumb](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-breadcrumb.md)**  


    Sets a breadcrumb value to the URL of the Web page that the chat visitor is viewing as the visitor chats with an agent. The agent can then see the value of the breadcrumb to determine the page the chat visitor is viewing.

-   **[VisitorId](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-visitorid.md)**  


    Generates a unique ID to track a chat visitor when they initiate a chat request and tracks the visitor's activities as the visitor navigates from one Web page to another.

-   **[SensitiveDataRuleTriggered for Agents](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-sensitivedataruletriggered-agent.md)**  


    Sets the sensitive data rules for the chat agent, such as blocking the agent's credit card, Social Security, phone and account numbers, or even profanity.

-   **[SensitiveDataRuleTriggered for Chasitors](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-sensitivedataruletriggered-chasitor.md)**  


    Sets the sensitive data rules for the chat visitor, such as blocking the visitor's credit card, Social Security, phone and account numbers, or even profanity.


