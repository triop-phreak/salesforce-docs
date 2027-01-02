---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4d1c2498ae8d3417b67d9a8eee04b36634455c9cdccf89a262b5f558bfae5cc4
title: AMQP Connector Examples
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/amqp-connector/latest/amqp-examples.md
canonical_url: https://docs.mulesoft.com/amqp-connector/latest/amqp-examples
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5f2ef06c1a72e4c5dca1494ecdc9ea589d263d2cbe5e932f52b18e55c89ab747
description: MuleSoft Documentation Site
products:
  - AMQP Connector
release: "1.9"
latest: true
---
---
product: AMQP Connector
version: 1.9
is-latest-version: true
---

# AMQP Connector Examples

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

To fully benefit from using Anypoint Connector for AMQP (AMQP Connector), see the following examples
of configuring the connector operations:

- [Manage Message Acknowledgments](https://docs.mulesoft.com/amqp-connector/latest/amqp-ack)  
  Configure AMQP Connector to manage different acknowledgment configurations, such as automatic
  acknowledgment on success, immediate acknowledgment, and manual acknowledgment.

- [Listen for New Messages](https://docs.mulesoft.com/amqp-connector/latest/amqp-listener)  
  Configure the Listener source to listen for new messages as they arrive into an AMQP queue.

- [Publish New Messages](https://docs.mulesoft.com/amqp-connector/latest/amqp-publish)  
  Configure the Publish operation to create a new AMQP message and send it to the specified
  exchange.

- [Consume Messages](https://docs.mulesoft.com/amqp-connector/latest/amqp-consume)  
  Configure the Consume operation to consume a message at any given time in the flow, from any given
  AMQP queue.

- [Publish Messages and Listen for Replies](https://docs.mulesoft.com/amqp-connector/latest/amqp-publish-consume)  
  Configure the Publish Consume operation to publish a message to any exchange, and then wait for a
  reply on a different destination.

- [Manage Transactions](https://docs.mulesoft.com/amqp-connector/latest/amqp-transactions)  
  Configure AMQP Connector to manage transactional connections to execute a series of operations.

- [Avoid Changing the AMQP Topography](https://docs.mulesoft.com/amqp-connector/latest/amqp-topography)  
  Configure AMQP Connector global config properties so that the declaration of AMQP exchanges and
  queues is disabled.

- [Connect to mTLS](https://docs.mulesoft.com/amqp-connector/latest/amqp-mtls)  
  Configure AMQP Connector to connect to an AMQP broker with mutual TLS (mTLS) authentication.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
