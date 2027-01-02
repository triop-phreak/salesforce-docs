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
  [Using Avro Schemas with APIkit for AsyncAPI](../../apikit/latest/apikit-asyncapi-avro-support)

- APIkit for AsyncAPI now supports Solace PubSub+ Connector and Anypoint Connector for Salesforce
  Pub/Sub (Salesforce Pub/Sub Connector).

  Expand your integration capabilities and streamline event-driven architectures. See
  [Supported Message Brokers](../../apikit/latest/apikit-asyncapi-module-reference#supported-message-brokers)

- Validation features are improved to create more robust and reliable API implementation.

  See
  [Validation of Messages](../../apikit/latest/apikit-asyncapi-module-reference#validation-of-messages).

- Multiple message handling in an operation is now improved.

  Enhance the flexibility and scalability of your API operations

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Product</th><th>Version</th></tr></thead><tbody><tr><td><p>Anypoint Code Builder</p></td><td><p>October 8, 2024 and later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.19.0 and later</p></td></tr><tr><td><p>Mule runtime</p></td><td><p>4.6.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## Known Issues

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Known Issue</p></td><td><p>ID</p></td></tr><tr><td><p>If you enable the validation and the <code>mediaType</code> of the message doesn’t match the <code>mediaType</code> specified in the API spec, the message isn’t flagged as invalid.</p></td><td><p>W-16663560</p></td></tr><tr><td><p>AsyncAPI Message Listener doesn’t preserve the <code>mediaType</code> property and transforms it as the <code>defaultContentType</code> present in the Async API spec unless AsyncAPI Message Listener supports the inbound message type.</p></td><td><p>W-16663585</p></td></tr><tr><td><p>In Salesforce Pub/Sub Connector, the source validation doesn’t work if <code>contentType</code> is application/XML.</p></td><td><p>W-16756836</p></td></tr><tr><td><p>When implementing AsyncAPI APIs in Windows, an empty extra Mule-config file is created.</p></td><td><p>W-15757808</p></td></tr><tr><td><p>APIkit for AsyncAPI connector fails while parsing Async APIs that reference Avro schema files.</p></td><td><p>W-16896197</p></td></tr></tbody></table>

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [APIkit for AsyncAPI](../../apikit/latest/apikit-for-asyncapi)

- [AsyncAPI Support to Implement Event-Driven Architecture](../platform/event-driven-api)
