---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0cf5739b51cc12d6e54e00db3de684aa55b8f9ae2d579e597cb860e1ed1aca4
title: Streaming API vs. Pub/Sub API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/using/pubsub-api-streaming-api-comparison.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/pubsub-api-streaming-api-comparison.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 792d8555de425c97b4ef13ed206b1248009aec472de6ad71c4bd8cf44c2bf39e
products:
  - Salesforce Platform
---

# Streaming API vs. Pub/Sub API

Pub/Sub API is a newer API that you can use to publish and subscribe to platform events and change data capture events. Based on gRPC API and HTTP/2, Pub/Sub API efficiently publishes and delivers binary event messages, and supports multiple programming languages. Before Pub/Sub API was introduced, the only way to subscribe to events in an external client was with Streaming API. This table compares some features of the two subscription APIs.

| |Streaming API|Pub/Sub API|
|--|-------------|-----------|
|Event encoding|JSON|Binary ([Apache Avro](https://avro.apache.org/))|
|Protocol|[CometD](https://cometd.org/), an implementation of the Bayeux protocol.|[gRPC](https://grpc.io/docs/what-is-grpc/) and protocol buffers|
|Subscription model|Push-based—The server delivers events as they become available in the event bus.|Pull-based—The client requests the number of events to receive as they become available in the event bus.|
|Subscription flow control|The client doesn’t control the number of events delivered from the server.|The client specifies how many events to receive for a Subscribe call based on event processing speed.|
|Publish status|Not supported with Streaming API. When using data APIs to publish events, the event queueing result is returned. When system resources are available, queued events are published. The final result isn’t returned to the client.|The final publishing result returned indicates that the event was successfully published or that the publish failed.|

**See Also**  


-   [*Pub/Sub API Developer Guide*](https://developer.salesforce.com/docs/platform/pub-sub-api/overview)

