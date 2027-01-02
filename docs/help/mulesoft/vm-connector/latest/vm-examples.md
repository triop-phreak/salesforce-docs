---
product: VM Connector
version: 2.0
is-latest-version: true
---

# VM Connector Examples

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

To fully benefit from using Anypoint Connector for Virtual Machine (VM Connector), see the following
examples of configuring the connector operations:

- [Dynamic Routing](vm-dynamic-routing)  
  Configure the **Publish** operation to dynamically route messages to different queues depending on
  certain conditions.

- [Propagate Message Attributes](vm-propagate-messages)  
  Configure both the **Publish** operation and **Listener** source to propagate message attributes
  through a VM queue via the message payload.

- [Send Messages across Different Apps](vm-publish-across-apps)  
  Configure the **Publish**, **VM Listener**, and **Consume** operations to send messages across
  different apps.

- [Publish and Listen to Messages](vm-publish-listen)  
  Configure the **Publish** operation and **Listener** source to publish a message that is received
  by a different flow.

- [Publish a Message and Get a Response](vm-publish-response)  
  Configure the **Publish consume** operation to publish a message and get a response.

- [Aggregate Messages Pending in Queue](vm-aggregate-messages)  
  Configure the VM **Publish**, **Consume** and Aggregators module to aggregate messages pending in
  a queue.

## See Also

- [Introduction to Anypoint Connectors](../../connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
