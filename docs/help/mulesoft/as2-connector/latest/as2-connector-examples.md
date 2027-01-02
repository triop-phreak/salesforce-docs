---
product: AS2 Connector
version: 8.0
is-latest-version: true
---

# AS2 Connector 8.0 Examples

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Mule applications using Anypoint Connector for AS2 (AS2 Connector) must include a global
configuration to add external libraries specific to the active security mode. Only one external libs
configuration is permitted per application, so you must configure this element manually in the
examples.

These examples show how to configure send and receive messages in AS2 Connector:

- [Receiving AS2 Messages and Sending Back MDNs](as2-connector-example-receive-send)  
  Configure the **As 2 listener** source to start receiving AS2 requests and the **Send with Sync
  MDN** and **Send with Async MDN** operations to start sending AS2 requests.

- [Receiving AS2 MDN Messages](as2-connector-example-receiving-mdn-messages)  
  Configure the **As 2 mdn listener** source to start receiving Message Disposition Notification
  (MDN) Messages.

- [Sending AS2 Messages and Receiving MDNs](as2-connector-example-send)  
  Configure the connector to send AS2 messages to a partner and handle both synchronous and
  asynchronous MDNs.

- [Sending MDNs to Multiple Partners](as2-connector-example-multiple-partners)  
  How to send MDNs to multiple partners.

## See Also

- [Introduction to Anypoint Connectors](../../connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
