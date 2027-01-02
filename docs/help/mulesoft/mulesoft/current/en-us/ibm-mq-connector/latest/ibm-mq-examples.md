---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 98efc554a3e1f32ec79c9a09a937cd89156b7dd77b6d6f458d5e07ef09998e46
title: IBM MQ Connector Examples
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/ibm-mq-connector/latest/ibm-mq-examples.md
canonical_url: https://docs.mulesoft.com/ibm-mq-connector/latest/ibm-mq-examples
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 311bdd70e866ad889239cc3e751ed260663848967fcca1527b2d1096009c6919
description: MuleSoft Documentation Site
products:
  - IBM MQ Connector
release: "3.0"
latest: true
---
---
product: IBM MQ Connector
version: 3.0
is-latest-version: true
---

# IBM MQ Connector Examples

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

To fully benefit from using Anypoint Connector for IBM MQ (IBM MQ Connector), see the following
examples of configuring the connector operations:

- [Manage Message Acknowledgments](https://docs.mulesoft.com/ibm-mq-connector/latest/ibm-mq-ack)  
  Configure IBM MQ Connector to manage different acknowledgment configurations, such as automatic
  acknowledgment on success, immediate acknowledgment, and manual acknowledgment.

- [Listen for New Messages](https://docs.mulesoft.com/ibm-mq-connector/latest/ibm-mq-listener)  
  Configure the **Listener** source with the JMS Connector to consume messages as they arrive at the
  destination.

- [Publish New Messages](https://docs.mulesoft.com/ibm-mq-connector/latest/ibm-mq-publish)  
  Configure the **Publish** operation to create a new JMS message and send it to the specified
  destination.

- [Consume Messages](https://docs.mulesoft.com/ibm-mq-connector/latest/ibm-mq-consume)  
  Configure the **Consume** operation to consume a message at any given time in the flow, from any
  given destination.

- [Publish Messages and Listen for Replies](https://docs.mulesoft.com/ibm-mq-connector/latest/ibm-mq-publish-consume)  
  Configure the **Publish consume** operation to publish a message to any exchange, and then wait
  for a reply on a different destination.

- [Manage Transactions](https://docs.mulesoft.com/ibm-mq-connector/latest/ibm-mq-transactions)  
  Configure IBM MQ Connector to manage transactional connections to execute a series of operations.

- [Configure Topic Subscription](https://docs.mulesoft.com/ibm-mq-connector/latest/ibm-mq-topic-subscription)  
  Configure topic subscriptions in IBM MQ Connector to control how subscriptions behave regarding
  the connection of the consumers and also how these consumers interact with each other.

- [Configure ADMIN.QUEUE to Refresh Connections](https://docs.mulesoft.com/ibm-mq-connector/latest/ibm-mq-connection-refresh)  
  Configure the use of `ADMIN.QUEUE` in IBM MQ Connector to control how connections and listeners
  are refreshed during runtime. This allows you to programmatically trigger connection resets or
  listener reconnections to recover from failures or perform maintenance without stopping the
  application.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
