---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 97d5e7ad0d80007a4ef84877128d767b969ebf2a69f2c92d22550f512d79d139
title: Pub/Sub API as a gRPC API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/event-bus/pub-sub-api/guides/grpc-api.md
canonical_url: https://developer.salesforce.com/docs/platform/pub-sub-api/guide/grpc-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7862cca7a14d192b51772f06f145cf2b2115a4d9d85f9975506da2a05d2a0a80
products:
  - Salesforce Platform
---
# Pub/Sub API as a gRPC API

Because the Pub/Sub API is a gRPC API, let’s define what a gRPC API is. gRPC is an open source Remote Procedure Call (RPC) framework that enables connecting devices, mobile applications, and browsers to backend services. With gRPC, a client app can call a method on a server as if it were a local object, making it easier for you to create distributed apps and services.

gRPC requires defining a service, which specifies the methods that can be called remotely with their parameters and return types. The server implements this interface and runs a gRPC server to handle client calls. The client has a stub that mirrors the methods available on the server.

![Pub/Sub API as a gRPC API](https://developer.salesforce.com/docs/media/pubsub-grpc-stub_.png "Pub/Sub API as a gRPC API")

## Pub/Sub API Endpoint

Pub/Sub API uses a secure gRPC channel to connect to the endpoint over SSL. For available endpoints, see [Pub/Sub API Endpoints](https://developer.salesforce.com/docs/platform/pub-sub-api/guide/pub-sub-endpoints.md).

## Protocol Buffer Messages and Binary Apache Avro Encoding for Event Payloads

Pub/Sub API uses protocol buffers as the Interface Definition Language (IDL) and as the underlying message interchange format. The Pub/Sub API service is defined in a proto file, with RPC method parameters, such as FetchRequest, and return types, such as FetchResponse, specified as protocol buffer messages. Within those protocol buffer messages, the payload field of published and delivered events is encoded in binary Apache Avro. For example, ProducerEvent is the event that the Publish and PublishStream RPC methods publish as part of PublishRequest. The `payload` field of ProducerEvent is encoded in binary Apache Avro, but the other fields aren't. Similarly, ConsumerEvent is the type of event that is delivered to a Subscribe RPC method as part of FetchResponse. The `payload` field of ConsumerEvent is encoded in binary Apache Avro, but the other fields aren't. For more information about event serialization, see [Event Data Serialization with Apache Avro](https://developer.salesforce.com/docs/platform/pub-sub-api/guide/event-avro-serialization.md).

![ProducerEvent and ConsumerEvent proto file definitions](https://developer.salesforce.com/docs/media/pubsub-proto-events.png "ProducerEvent and ConsumerEvent proto file definitions")

This proto file example is based on the Pub/Sub API proto file, but we shortened it in the illustration. The proto file defines the service by listing the methods to publish, subscribe, get the schema, and get the topic information. For the full definition of the Pub/Sub API proto file, see [Pub/Sub API proto file](https://github.com/forcedotcom/pub-sub-api/blob/main/pubsub_api.proto) in GitHub.

![gRPC proto file example](https://developer.salesforce.com/docs/media/pubsub-proto-example.png "gRPC proto file example")

This proto file excerpt lists the messages for the Subscribe method. FetchRequest is the request message of the Subscribe method. FetchResponse is the response message of the Subscribe method. For brevity, we omitted other messages in this example.
