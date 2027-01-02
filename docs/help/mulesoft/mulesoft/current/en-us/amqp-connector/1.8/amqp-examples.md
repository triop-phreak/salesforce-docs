---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: df672c42db35bbbbd59e861de1f59f414665fc418e62f97c3ba34705a08197b6
title: AMQP Connector Examples
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/amqp-connector/1.8/amqp-examples.md
canonical_url: https://docs.mulesoft.com/amqp-connector/1.8/amqp-examples
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 55e178e6c421681ea080369d0c3cce8b07dea65f3dce27866bca00bba0298513
description: MuleSoft Documentation Site
products:
  - AMQP Connector
release: "1.8"
latest: false
---
---
product: AMQP Connector
version: 1.8
---

# AMQP Connector Examples

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

To fully benefit from using Anypoint Connector for AMQP (AMQP Connector), see the following examples
of configuring the connector operations:

- [Manage Message Acknowledgments](https://docs.mulesoft.com/amqp-connector/1.8/amqp-ack)  
  Configure AMQP Connector to manage different acknowledgment configurations, such as automatic
  acknowledgment on success, immediate acknowledgment, and manual acknowledgment.

- [Listen for New Messages](https://docs.mulesoft.com/amqp-connector/1.8/amqp-listener)  
  Configure the Listener source to listen for new messages as they arrive into an AMQP queue.

- [Publish New Messages](https://docs.mulesoft.com/amqp-connector/1.8/amqp-publish)  
  Configure the Publish operation to create a new AMQP message and send it to the specified
  exchange.

- [Consume Messages](https://docs.mulesoft.com/amqp-connector/1.8/amqp-consume)  
  Configure the Consume operation to consume a message at any given time in the flow, from any given
  AMQP queue.

- [Publish Messages and Listen for Replies](https://docs.mulesoft.com/amqp-connector/1.8/amqp-publish-consume)  
  Configure the Publish Consume operation to publish a message to any exchange, and then wait for a
  reply on a different destination.

- [Manage Transactions](https://docs.mulesoft.com/amqp-connector/1.8/amqp-transactions)  
  Configure AMQP Connector to manage transactional connections to execute a series of operations.

- [Avoid Changing the AMQP Topography](https://docs.mulesoft.com/amqp-connector/1.8/amqp-topography)  
  Configure AMQP Connector global config properties so that the declaration of AMQP exchanges and
  queues is disabled.

- [Connect to mTLS](https://docs.mulesoft.com/amqp-connector/1.8/amqp-mtls)  
  Configure AMQP Connector to connect to an AMQP broker with mutual TLS (mTLS) authentication.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
