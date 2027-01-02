---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3bc9f34830e5001875e44853c1e466299731b4da31f381975a110f5a9e5627bc
title: APIkit for AsyncAPI 1.1.0 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/apikit/apikit-for-asyncapi-1.1.0.rn.md
canonical_url: https://docs.mulesoft.com/release-notes/apikit/apikit-for-asyncapi-1.1.0.rn
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1b830e2eec9ae13c4cb633b6a0b90c90bb70f8bc8d4f57e1036f23d3860b0ebe
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# APIkit for AsyncAPI 1.1.0 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

APIkit for AsyncAPI supports scaffolding Mule apps with the AsyncAPI 2.6 spec in Anypoint Code
Builder and Anypoint Studio. With this support, you can use asynchronous messaging protocols and
design event-driven APIs.

## October 8, 2024

## What’s New

- APIkit for AsyncAPI now supports Avro schemas

  Improve data serialization for your API interactions. See
  [Using Avro Schemas with APIkit for AsyncAPI](https://docs.mulesoft.com/apikit/latest/apikit-asyncapi-avro-support)

- APIkit for AsyncAPI now supports Solace PubSub+ Connector and Anypoint Connector for Salesforce
  Pub/Sub (Salesforce Pub/Sub Connector).

  Expand your integration capabilities and streamline event-driven architectures. See
  [Supported Message Brokers](https://docs.mulesoft.com/apikit/latest/apikit-asyncapi-module-reference#supported-message-brokers)

- Validation features are improved to create more robust and reliable API implementation.

  See
  [Validation of Messages](https://docs.mulesoft.com/apikit/latest/apikit-asyncapi-module-reference#validation-of-messages).

- Multiple message handling in an operation is now improved.

  Enhance the flexibility and scalability of your API operations

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Product</th><th>Version</th></tr></thead><tbody><tr><td><p>Anypoint Code Builder</p></td><td><p>October 8, 2024 and later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.19.0 and later</p></td></tr><tr><td><p>Mule runtime</p></td><td><p>4.6.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## Known Issues

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Known Issue</p></td><td><p>ID</p></td></tr><tr><td><p>If you enable the validation and the <code>mediaType</code> of the message doesn’t match the <code>mediaType</code> specified in the API spec, the message isn’t flagged as invalid.</p></td><td><p>W-16663560</p></td></tr><tr><td><p>AsyncAPI Message Listener doesn’t preserve the <code>mediaType</code> property and transforms it as the <code>defaultContentType</code> present in the Async API spec unless AsyncAPI Message Listener supports the inbound message type.</p></td><td><p>W-16663585</p></td></tr><tr><td><p>In Salesforce Pub/Sub Connector, the source validation doesn’t work if <code>contentType</code> is application/XML.</p></td><td><p>W-16756836</p></td></tr><tr><td><p>When implementing AsyncAPI APIs in Windows, an empty extra Mule-config file is created.</p></td><td><p>W-15757808</p></td></tr><tr><td><p>APIkit for AsyncAPI connector fails while parsing Async APIs that reference Avro schema files.</p></td><td><p>W-16896197</p></td></tr></tbody></table>

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [APIkit for AsyncAPI](https://docs.mulesoft.com/apikit/latest/apikit-for-asyncapi)

- [AsyncAPI Support to Implement Event-Driven Architecture](https://docs.mulesoft.com/release-notes/platform/event-driven-api)
