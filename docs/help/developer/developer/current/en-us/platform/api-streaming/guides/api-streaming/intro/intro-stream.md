---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ad1b6d4ec173aec11a0aff6a3e18aa95e2ceb3c0adced28a681c53003f9efa6
title: Getting Started with Streaming API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/intro/intro-stream.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/intro-stream.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85e7df68df17a7b41d2c6f610a180b7a9c88c73393aa8a82cffd276882f29199
products:
  - Salesforce Platform
---

# Getting Started with Streaming API

Streaming API enables streaming of events using push technology and provides a subscription mechanism for receiving events in near real time. The Streaming API subscription mechanism supports multiple types of events, including PushTopic events, generic events, platform events, and change data capture events.

**important:** If you're writing an app for publishing and subscribing to platform events and change data capture events, we recommend you use [Pub/Sub API](https://developer.salesforce.com/docs/platform/pub-sub-api/overview) instead of Streaming API. Pub/Sub API is a newer API. Based on gRPC API and HTTP/2, Pub/Sub API efficiently publishes and delivers binary event messages.

Consider these applications for Streaming API.

## Applications That Poll Frequently

Applications that have constant polling action against the Salesforce infrastructure consume unnecessary API calls and processing time. They can benefit from Streaming API because it reduces the number of requests that return no data.

## General Notification

Applications that require general notification of data changes in an org. By using Streaming API, these applications can reduce the number of API calls and improve performance. You can use Streaming API with any Salesforce org as long as you enable the API. To ensure continuity during instance refreshes and org migrations, we recommend using your org’s My Domain login URL instead of its instance in the Streaming API endpoint.

-   **[Push Technology](https://developer.salesforce.com/docs/platform/api-streaming/guide/intro-push-technology.md)**  


    Push technology, also called the publish/subscribe model, transfers information that is initiated from a server to the client. This type of communication is the opposite of pull technology in which a request for information is made from a client to the server.

-   **[Bayeux Protocol, CometD, and Long Polling](https://developer.salesforce.com/docs/platform/api-streaming/guide/bayeauxprotocolandcometd.md)**  


    Streaming API uses the Bayeux protocol and CometD for long polling.

-   **[Streaming API Terms](https://developer.salesforce.com/docs/platform/api-streaming/guide/terms.md)**  


    Learn about terms used for Streaming API.

-   **[How the Client Connects](https://developer.salesforce.com/docs/platform/api-streaming/using/using-streaming-api-client-connection.md)**  


    Streaming API uses the HTTP/1.1 request-response model and the Bayeux protocol (CometD implementation). A Bayeux client connects to Streaming API in multiple stages.

-   **[Message Reliability](https://developer.salesforce.com/docs/platform/api-streaming/using/using-streaming-api-stateless.md)**  


    For clients subscribed with API version 37.0 or later, Streaming API provides reliable message delivery by enabling you to replay past events through durable streaming. Clients subscribed with API version 36.0 or earlier might not receive all messages in some situations.

-   **[Message Durability](https://developer.salesforce.com/docs/platform/api-streaming/using/using-streaming-api-durability.md)**  


    Salesforce stores PushTopic events, generic events, and standard-volume events for 24 hours and high-volume events for 72 hours. High-volume events include platform events and change data capture events. Standard-volume events are no longer available and include only events defined before Spring ’19. With API version 37.0 and later, you can retrieve events that are within the retention window through durable streaming.

-   **[Streaming Event Features](https://developer.salesforce.com/docs/platform/api-streaming/using/event-comparison.md)**  


    The Lightning Platform offers several types of streaming events. To determine which event meets your use case, compare the features of the various events.

-   **[Streaming API vs. Pub/Sub API](https://developer.salesforce.com/docs/platform/api-streaming/using/pubsub-api-streaming-api-comparison.md)**  


    Pub/Sub API is a newer API that you can use to publish and subscribe to platform events and change data capture events. Based on gRPC API and HTTP/2, Pub/Sub API efficiently publishes and delivers binary event messages, and supports multiple programming languages. Before Pub/Sub API was introduced, the only way to subscribe to events in an external client was with Streaming API. This table compares some features of the two subscription APIs.

-   **[Differences Between Change Events Received with Streaming API vs. Pub/Sub API](https://developer.salesforce.com/docs/platform/api-streaming/using/cdc-event-diff-pubsub-cometd.md)**  


    The format of change events received with Streaming API differs from change events received with Pub/Sub API. Streaming API delivers the entire event message in JSON format while Pub/Sub API delivers the event payload in the Apache Avro binary format.

-   **[API End-of-Life Policy](https://developer.salesforce.com/docs/platform/api-streaming/using/api-streaming-eol.md)**  


    Check out the policy for retiring API versions, and which Streaming API versions are supported, deprecated, or retired.


