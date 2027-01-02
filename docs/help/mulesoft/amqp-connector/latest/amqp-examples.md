---
product: AMQP Connector
version: 1.9
is-latest-version: true
---

# AMQP Connector Examples

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

To fully benefit from using Anypoint Connector for AMQP (AMQP Connector), see the following examples
of configuring the connector operations:

- [Manage Message Acknowledgments](amqp-ack)  
  Configure AMQP Connector to manage different acknowledgment configurations, such as automatic
  acknowledgment on success, immediate acknowledgment, and manual acknowledgment.

- [Listen for New Messages](amqp-listener)  
  Configure the Listener source to listen for new messages as they arrive into an AMQP queue.

- [Publish New Messages](amqp-publish)  
  Configure the Publish operation to create a new AMQP message and send it to the specified
  exchange.

- [Consume Messages](amqp-consume)  
  Configure the Consume operation to consume a message at any given time in the flow, from any given
  AMQP queue.

- [Publish Messages and Listen for Replies](amqp-publish-consume)  
  Configure the Publish Consume operation to publish a message to any exchange, and then wait for a
  reply on a different destination.

- [Manage Transactions](amqp-transactions)  
  Configure AMQP Connector to manage transactional connections to execute a series of operations.

- [Avoid Changing the AMQP Topography](amqp-topography)  
  Configure AMQP Connector global config properties so that the declaration of AMQP exchanges and
  queues is disabled.

- [Connect to mTLS](amqp-mtls)  
  Configure AMQP Connector to connect to an AMQP broker with mutual TLS (mTLS) authentication.

## See Also

- [Introduction to Anypoint Connectors](../../connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
