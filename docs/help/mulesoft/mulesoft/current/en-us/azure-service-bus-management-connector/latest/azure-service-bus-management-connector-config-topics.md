---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 08f0ce7a0e752557a80826286ec527b0d0a4ea775d4efe24d75b3649ceea580a
title: Azure Service Bus Management 1.0 Additional Configuration Information
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/azure-service-bus-management-connector/latest/azure-service-bus-management-connector-config-topics.md
canonical_url: https://docs.mulesoft.com/azure-service-bus-management-connector/latest/azure-service-bus-management-connector-config-topics
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7f2686604b48a6b3a521b2a0d4565930dfc3c035cf5de541ac926a7457d69a9d
description: MuleSoft Documentation Site
products:
  - Azure Service Bus Management Connector
release: "1.0"
latest: true
---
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

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
