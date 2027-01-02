---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bfad206fb1f0274ad79e5a02a735007a2fe60197015875a755b414df78f38528
title: Getting Started with the Chat REST API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-rest/guides/chat-rest/live-agent-rest-getting-started.md
canonical_url: https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-getting-started.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a17dcfe88f590ad06b705e7013a0656197efb927a64368cf1e70c551e5e2379
products:
  - Service Cloud
---



# Getting Started with the Chat REST API

Learn how to start, confirm, and end a Chat session with the Chat REST API.

**note:** The legacy chat product is scheduled for retirement on February 14, 2026, and is in maintenance mode until then. During this phase, you can continue to use chat, but we no longer recommend that you implement new chat channels. To avoid service interruptions to your customers, migrate to [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5). Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time. Learn about chat retirement in [Help](https://help.salesforce.com/s/articleView?id=001790618&type=1).


## Retrieve Your Chat API Endpoint

Your Chat API endpoint is a unique URL that lets you access data from your organization’s Chat sessions. To find your organization’s Chat API endpoint:

1.  From Setup, in the Quick Find box, enter `Chat Settings`, and then select **Chat Settings**.
2.  Retrieve the hostname from the Chat API Endpoint. The hostname is the URL without “/chat/rest/” at the end, for example, “https://yourChatApiEndpoint.com”. Substitute _HOSTNAME_ in the Chat API endpoints with this URL.

![The hostname that you retrieve from the Chat Settings page in Settings.](https://developer.salesforce.com/media/chat-rest/live_agent_rest_get_hostname.png)

## Start a Chat Session

To start a Chat session, send a [SessionId](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-sessionid.md) request. Replace _HOSTNAME_ with the URL that you retrieved from Chat API Endpoint.

```nolang
GET https://HOSTNAME/chat/rest/System/SessionId/
```

Use these [Request Headers](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-required-headers.md).

-   `X-LIVEAGENT-AFFINITY`
-   `X-LIVEAGENT-API-VERSION`

## Confirm the Chat Session Started

A [ChatRequestSuccess](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-chatrequestsuccess.md) response tells you that the Chat session started.

```nolang
{
        queuePosition: 1,
        estimatedWaitTime: 120,
        geoLocation: {
                countryCode:"US",
                countryName: "United States of America",
                region: "CA",
                city: "San Francisco",
                organization: Salesforce,
                latitude: 37.793880,
                longitude: -122.395114
        },
        url: "http://yoursite",
        oref: "http://www.google.com?q=yoursite",
        postChatUrl: "http://yoursite/postchat",
        customDetails: [
                {
                        label: "E-mail Address",
                        value: "jon@example.com",
                        transcriptFields: [
                                 "c__EmailAddress"
                         ],
                        displayToAgent: true
                }                        

        ],
        visitorId: "acd47048-bd80-476e-aa33-741bd5cb05d3"
}
```

Then wait for a [ChatEstablished](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-chatestablished.md) response. That response tells you that an agent accepted the chat session.

```nolang
{
        name: "Andy L.",
        userId: "f1dda237-57f8-4816-b8e8-59775f1e44c8",
        sneakPeekEnabled: true
}
```

Now you’re ready to send, for example, [Messages](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-messages.md) requests. Before you send further requests, wait until you receive the [ChatRequestSuccess](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-chatrequestsuccess.md) and [ChatEstablished](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-chatestablished.md) responses, otherwise the API throws a `Null Pointer` exception, and you receive a 500 error.

## End the Chat Session

The Chat session ends when you send a [ChatEnd](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-chatend.md) request or send a `DELETE` [SessionId](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-sessionid.md) request. In both request types, _X-LIVEAGENT-SESSION-KEY_ is the unique ID of the Chat session that you want to end.

Here’s the [ChatEnd](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-chatend.md) request.

```nolang
https://HOSTNAME/chat/rest/Chasitor/ChatEnd
```

Use these [Request Headers](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-required-headers.md).

-   `X-LIVEAGENT-AFFINITY`
-   `X-LIVEAGENT-API-VERSION`
-   `X-LIVEAGENT-SESSION-KEY`
-   `X-LIVEAGENT-SEQUENCE`

Here’s the [SessionId](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-sessionid.md) request.

```nolang
DELETE https://HOSTNAME/chat/rest/System/SessionId/X_LIVEAGENT_SESSION_KEY
```

Where `HOSTNAME` and `X_LIVEAGENT_SESSION_KEY` are variables.

Use these [Request Headers](https://developer.salesforce.com/docs/service/chat-rest/guide/live-agent-rest-required-headers.md).

-   `X-LIVEAGENT-AFFINITY`
-   `X-LIVEAGENT-API-VERSION`

