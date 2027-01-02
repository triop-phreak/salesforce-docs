---
product: JMS Connector
version: 2.0
is-latest-version: true
---

# JMS Connector Examples

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

To fully benefit from using Anypoint Connector for JMS (JMS Connector), see the following examples
of configuring the connector operations:

- [Configure an ActiveMQ Connection](jms-activemq-configuration)  
  Configure JMS Connector to connect to ActiveMQ.

- [Manage Message Acknowledgements](jms-ack)  
  Configure JMS Connector to manage different acknowledgment configurations, such as automatic
  acknowledgment on success, immediate acknowledgment, and manual acknowledgment.

- [Listen for New Messages](jms-listener)  
  Configure the **On New Message** source to listen for new messages as they arrive to the
  destination.

- [Publish New Messages](jms-publish)  
  Configure the **Publish** operation to create a new message and send it to the specified
  destination.

- [Consume Messages](jms-consume)  
  Configure the **Consume** operation to consume a message at any given time in the flow, from any
  given destination.

- [Publish Messages and Listen for Replies](jms-publish-consume)  
  Configure the **Publish consume** operation to publish a message to any destination, and then wait
  for a reply on a different destination.

- [Publish and Consume Messages Within Flows](jms-publish-consume-example)  
  Configure the **Publish consume** operation to publish and consume messages within two flows, and
  use a correlation ID to ensure that the incoming messages are replies to a specific outgoing
  message.

- [Manage Transactions](jms-transactions)  
  Configure JMS Connector to execute a series of operations that are performed only when the
  transaction is committed.

- [Configure Topic Subscription](jms-topic-subscription)  
  Configure topics subscriptions in JMS Connector to control how subscriptions behave regarding
  consumers connections and also how these consumers interact with each other.

- [Configure XA Transactions](jms-xa-transactions)  
  Configure XA transactions using the **XA Connection Pool** and the **Transaction Type** fields.

## See Also

- [Introduction to Anypoint Connectors](../../connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
