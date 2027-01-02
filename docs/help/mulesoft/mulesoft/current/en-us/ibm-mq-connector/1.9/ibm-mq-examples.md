---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 328553752d0736218e82590fda6aedc37b88742aef711f58f92d040bb8d55080
title: IBM MQ Connector Examples
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/ibm-mq-connector/1.9/ibm-mq-examples.md
canonical_url: https://docs.mulesoft.com/ibm-mq-connector/1.9/ibm-mq-examples
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3d395f1c27128acc4c529a534c5d76cdf188f92f6e994011c41db8bb540a5762
description: MuleSoft Documentation Site
products:
  - IBM MQ Connector
release: "1.9"
latest: false
---
---
product: IBM MQ Connector
version: 1.9
---

# IBM MQ Connector Examples

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

To fully benefit from using Anypoint Connector for IBM MQ (IBM MQ Connector), see the following
examples of configuring the connector operations:

- [Manage Message Acknowledgments](https://docs.mulesoft.com/ibm-mq-connector/1.9/ibm-mq-ack)  
  Configure IBM MQ Connector to manage different acknowledgment configurations, such as automatic
  acknowledgment on success, immediate acknowledgment, and manual acknowledgment.

- [Listen for New Messages](https://docs.mulesoft.com/ibm-mq-connector/1.9/ibm-mq-listener)  
  Configure the **Listener** source with the JMS Connector to consume messages as they arrive at the
  destination.

- [Publish New Messages](https://docs.mulesoft.com/ibm-mq-connector/1.9/ibm-mq-publish)  
  Configure the **Publish** operation to create a new JMS message and send it to the specified
  destination.

- [Consume Messages](https://docs.mulesoft.com/ibm-mq-connector/1.9/ibm-mq-consume)  
  Configure the **Consume** operation to consume a message at any given time in the flow, from any
  given destination.

- [Publish Messages and Listen for Replies](https://docs.mulesoft.com/ibm-mq-connector/1.9/ibm-mq-publish-consume)  
  Configure the **Publish consume** operation to publish a message to any exchange, and then wait
  for a reply on a different destination.

- [Manage Transactions](https://docs.mulesoft.com/ibm-mq-connector/1.9/ibm-mq-transactions)  
  Configure IBM MQ Connector to manage transactional connections to execute a series of operations.

- [Configure Topic Subscription](https://docs.mulesoft.com/ibm-mq-connector/1.9/ibm-mq-topic-subscription)  
  Configure topic subscriptions in IBM MQ Connector to control how subscriptions behave regarding
  the connection of the consumers and also how these consumers interact with each other.

- [Configure ADMIN.QUEUE to Refresh Connections](https://docs.mulesoft.com/ibm-mq-connector/1.9/ibm-mq-connection-refresh)  
  Configure the use of `ADMIN.QUEUE` in IBM MQ Connector to control how connections and listeners
  are refreshed during runtime. This allows you to programmatically trigger connection resets or
  listener reconnections to recover from failures or perform maintenance without stopping the
  application.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
