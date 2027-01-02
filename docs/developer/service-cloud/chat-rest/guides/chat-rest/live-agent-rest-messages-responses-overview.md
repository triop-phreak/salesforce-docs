---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc31f5caf62797bff730652dcbd8f7cf28c7fbc9a9b36e708aef8f08f3b32608
title: Chat REST API Messages Response Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-rest/guides/chat-rest/live-agent-rest-messages-responses-overview.md
canonical_url: https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-messages-responses-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 697e35942a4f2e41cd9c3b477e27f8628ff7c03a4e512332c9cf0aa4be5892ff
products:
  - Service Cloud
---

# Chat REST API Messages Response Objects

The `Messages` request returns an array of objects that represent all the events that occurred during an agent’s chat with a chat customer.

This request can return several subtypes with unique response bodies, depending on the events that occurred within the chat.

Here is an example of the structure of a `Messages` response array:

```nolang
{
    "messages":{
        "type":"array",
        "description":"The messages sent over the course of a chat.",
        "items":{
            "name":"Message",
            "type":"object",
            "properties": {
                "type": {
                    "type":"string",
                    "description":"The type of message that was received.",
                    "required":true,
                    "version":29.0
            },
            "message": {
                "type":"object",
                "description":"A placeholder object for the message that was received.
                 Can return any of the responses available for the Messages request.",
                "required":true,
                "version":29.0
            }
        }
    },
    "required":true,
    "version":29.0
},
"sequence":{
    "type":"integer",
    "description":"The sequence of the message as it was received over 
     the course of a chat.",
    "required":true,
    "version":29.0
    }
}
```

-   **[AgentDisconnect](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-agentdisconnect.md)**  


    Indicates that the agent has been disconnected from the chat.

-   **[AgentNotTyping](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-agentnottyping.md)**  


    Indicates that the agent is not typing a message to the chat visitor.

-   **[AgentTyping](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-agenttyping.md)**  


    Indicates that the agent is typing a message to the chat visitor.

-   **[ChasitorSessionData](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-chasitorsessiondata.md)**  


    Returns the current chat session data for the chat visitor. This request is used to restore the session data for a chat visitor's chat session after a ReconnectSessionrequest is sent.

-   **[ChatEnded](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-chatended.md)**  


    Indicates that the chat has ended.

-   **[ChatEstablished](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-chatestablished.md)**  


    Indicates that an agent has accepted a chat request and is engaged in a chat with a visitor.

-   **[ChatMessage](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-chatmessage-response.md)**  


    Indicates a new chat message has been sent from an agent to a chat visitor.

-   **[ChatRequestFail](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-chatrequestfail.md)**  


    Indicates that the chat request was not successful.

-   **[ChatRequestSuccess](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-chatrequestsuccess.md)**  


    Indicates that the chat request was successful and routed to available agents.

-   **[ChatTransferred](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-chattransferred.md)**  


    Indicates the chat was transferred from one agent to another.

-   **[CustomEvent](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-customevent-response.md)**  


    Indicates a custom event was sent from an agent to a chat visitor during a chat.

-   **[NewVisitorBreadcrumb](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-newvisitorbreadcrumb.md)**  


    Indicates the URL of the Web page the chat visitor is currently viewing.

-   **[QueueUpdate](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-queueupdate.md)**  


    Indicates the new position of the chat visitor in the chat queue when the visitor's position in the queue changes.

-   **[SensitiveDataRules](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-sensitivedatarules.md)**  


    Lists the sensitive data rules.


