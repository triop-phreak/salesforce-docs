---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75a1c94a7d59eac3f98903f71ba264ae7a06058a660070d511a4d00f65e41c80
title: Event Data Serialization with Apache Avro
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/event-bus/pub-sub-api/guides/event-avro-serialization.md
canonical_url: https://developer.salesforce.com/docs/platform/pub-sub-api/guide/event-avro-serialization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ea1a2eb4c0be6afb7d320a32c7836a45c9aa374372a5ec8bce51d890752263d
products:
  - Salesforce Platform
---
# Event Data Serialization with Apache Avro

Pub/Sub API publishes and delivers binary-encoded events with payloads encoded in the Apache Avro schema. Apache Avro is a data serialization system that provides a binary or JSON data encoding and a schema. The Avro binary encoding is more efficient than the Avro JSON encoding because it enables faster serialization and produces smaller sizes of serialized data. For more information, see [Data Serialization and Deserialization](https://avro.apache.org/docs/++version++/specification/#data-serialization-and-deserialization) in the Apache Avro specification.

When sending or receiving events from Pub/Sub API, your app must use Apache Avro to serialize and deserialize event payloads. Before you publish an event message, encode it to the Avro format. And when you receive an event message, decode it using the Avro format before you can retrieve the contents of the event payload. For more information, see [Pub/Sub API as a gRPC API](https://developer.salesforce.com/docs/platform/pub-sub-api/guide/grpc-api.md) and the [Apache Avro Documentation](https://avro.apache.org/docs/current/index.html). The [Python Quick Start for Pub/Sub API](https://developer.salesforce.com/docs/platform/pub-sub-api/guide/qs-python-quick-start.md) includes example functions for encoding and decoding the event messages using Avro.

Pub/Sub API doesn’t validate the Avro format of the event payload that’s passed in to the [Publish](https://developer.salesforce.com/docs/platform/pub-sub-api/references/methods/publish-rpc.html) or [PublishStream](https://developer.salesforce.com/docs/platform/pub-sub-api/references/methods/publishstream-rpc.html) calls. It’s up to the client to make sure that the event payload is in Avro format and that it’s valid. The `Publish` and `PublishStream` calls complete successfully even if an event payload isn’t in valid Avro format. Because an event with an invalid payload fails to deserialize, a subscriber must filter out the events with invalid payloads.

**See Also**

- [Event Deserialization Considerations](https://developer.salesforce.com/docs/platform/pub-sub-api/guide/event-deserialization-considerations.md)
