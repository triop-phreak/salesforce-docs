---
product: Release Notes
version: master
---

# APIkit for AsyncAPI 1.1.1 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

APIkit for AsyncAPI supports scaffolding Mule apps with the AsyncAPI 2.6 spec in Anypoint Code
Builder and Anypoint Studio. With this support, you can use asynchronous messaging protocols and
design event-driven APIs.

## January 31, 2025

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Product</th><th>Version</th></tr></thead><tbody><tr><td><p>Anypoint Code Builder</p></td><td><p>February 4, 2025 and later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.20.0 and later</p></td></tr><tr><td><p>Mule runtime</p></td><td><p>4.6.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>APIkit for AsyncAPI now adds the <code>brokerHost</code> broker for Solace to the <code>dev-properties.properties</code> as a property.</p></td><td><p>W-17245272</p></td></tr><tr><td><p>DataSense no longer encounters a <code>NullPointerException</code> when the <code>contentType</code> field is missing in the AsyncAPI spec in Studio.</p></td><td><p>W-16979930</p></td></tr><tr><td><p>APIkit for AsyncAPI no longer fails on parsing Async APIs that refer to external message schema files.</p></td><td><p>W-16896197</p></td></tr></tbody></table>

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [APIkit for AsyncAPI](../../apikit/latest/apikit-for-asyncapi)

- [AsyncAPI Support to Implement Event-Driven Architecture](../platform/event-driven-api)
