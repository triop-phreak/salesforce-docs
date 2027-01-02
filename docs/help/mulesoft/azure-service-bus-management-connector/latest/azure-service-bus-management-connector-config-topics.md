---
product: Azure Service Bus Management Connector
version: 1.0
is-latest-version: true
---

# Azure Service Bus Management 1.0 Additional Configuration Information

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for Azure Service Bus Management (Azure Service Bus Management Connector) cannot
perform a connectivity test at startup using the **Test Connection** button in the global element of
the connector configuration when you restrict access to your resources and you have a security
policy with permissions at the resource level only. This scenario occurs because the security policy
targets the root level of the namespace, which might be forbidden due to the customized policy
applied to the shared access key.

## See Also

- [Introduction to Anypoint Connectors](../../connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
