---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 90bed736b1f2d15f597ee4cbe27e99926549e53c2c453505b60f3fb4ac0009cc
title: Azure Service Bus Connector 3.7
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/microsoft-azure-sb-connector/3.7/index.md
canonical_url: https://docs.mulesoft.com/microsoft-azure-sb-connector/3.7/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1aa4897de9ad1a50e64816ba6fad9e77f4f38d2b74a0b6887adda5aa4005220f
description: MuleSoft Documentation Site
products:
  - Azure Service Bus Connector
release: "3.7"
latest: false
---
---
product: Azure Service Bus Connector
version: 3.7
---

# Azure Service Bus Connector 3.7

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for Azure Service Bus (Azure Service Bus Connector) makes it easy to build
integrations that send messages to and receive messages from Azure Service Bus, which is an
asynchronous messaging cloud platform. This connector supports communication with queues and topics
and can perform actions such as:

- Send to queue

- Send to topic

- Receive from queue

- Receive from subscription

To use the Azure management API for CRUD operations of queues, topics, subscriptions, and rules, use
Anypoint Connector for Azure Service Bus Management (Azure Service Bus Management Connector).

> [!NOTE] This connector supports integrations with Azure Service Bus (cloud). It does not work with
> Microsoft Service Bus (on-premises). To connect with Microsoft Service Bus on-premises, use
> Anypoint Connector for Microsoft Service Bus.
>
> This connector does not work with Event Hubs.

For compatibility information and fixed issues, see the release notes.

## Before You Begin

To use this connector, you must be familiar with:

- The Azure Service Bus APIs

- Anypoint connectors

- Mule runtime engine (Mule)

- Elements and global elements in a Mule flow

- How to create a Mule app using Anypoint Studio

## Audience

- New user

  To create your Mule app, see:

- [Studio Configuration](https://docs.mulesoft.com/microsoft-azure-sb-connector/3.7/azure-service-bus-connector-studio)

- [Examples](https://docs.mulesoft.com/microsoft-azure-sb-connector/3.7/azure-service-bus-connector-examples), which provides one or more use cases for the
  connector.

- Advanced user

- Read the following:

- [XML and Maven Support](https://docs.mulesoft.com/microsoft-azure-sb-connector/3.7/azure-service-bus-connector-xml-maven)

- [Examples](https://docs.mulesoft.com/microsoft-azure-sb-connector/3.7/azure-service-bus-connector-examples) topics

## Authentication Types

Azure Service Bus Connector supports the following connection types to connect to Azure:

- Shared Access Signature (SAS)

- Azure Active Directory (AAD)

For information about configuring these authentication types, see
[Using Anypoint Studio to Configure Azure Service Bus Connector](https://docs.mulesoft.com/microsoft-azure-sb-connector/3.7/azure-service-bus-connector-studio).

## Next Step

After you complete the prerequisites and experiment with templates and examples, you are ready to
create an app and configure the connector using
[Anypoint Studio](https://docs.mulesoft.com/microsoft-azure-sb-connector/3.7/azure-service-bus-connector-studio).

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Use Exchange to Discover Connectors, Templates, and Examples](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)

- [Azure Service Bus Connector Release Notes](https://docs.mulesoft.com/release-notes/connector/azure-service-bus-connector-release-notes-mule-4)

- [Azure Service Bus Management Connector](https://docs.mulesoft.com/azure-service-bus-management-connector/latest/)

- [Azure Service Bus Connector on Exchange](https://anypoint.mulesoft.com/exchange/com.mulesoft.connectors/mule-azure-service-bus-connector/)

- [Salesforce Help](https://help.salesforce.com)
