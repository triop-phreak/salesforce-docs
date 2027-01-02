---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d812b5d914a6f78abfd61e0543e974af762a1b50aeee9345347c785f4644a963
title: AS2 Connector 8.0 Examples
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/as2-connector/latest/as2-connector-examples.md
canonical_url: https://docs.mulesoft.com/as2-connector/latest/as2-connector-examples
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a225eb68891df7f7dab04d3b082ccfde184b14540f13ecc366aaa51ec959882f
description: MuleSoft Documentation Site
products:
  - AS2 Connector
release: "8.0"
latest: true
---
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

- [Receiving AS2 Messages and Sending Back MDNs](https://docs.mulesoft.com/as2-connector/latest/as2-connector-example-receive-send)  
  Configure the **As 2 listener** source to start receiving AS2 requests and the **Send with Sync
  MDN** and **Send with Async MDN** operations to start sending AS2 requests.

- [Receiving AS2 MDN Messages](https://docs.mulesoft.com/as2-connector/latest/as2-connector-example-receiving-mdn-messages)  
  Configure the **As 2 mdn listener** source to start receiving Message Disposition Notification
  (MDN) Messages.

- [Sending AS2 Messages and Receiving MDNs](https://docs.mulesoft.com/as2-connector/latest/as2-connector-example-send)  
  Configure the connector to send AS2 messages to a partner and handle both synchronous and
  asynchronous MDNs.

- [Sending MDNs to Multiple Partners](https://docs.mulesoft.com/as2-connector/latest/as2-connector-example-multiple-partners)  
  How to send MDNs to multiple partners.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
