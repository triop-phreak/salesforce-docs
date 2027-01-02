---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f2755a603be2928e8c59d9664208f8c13a29115fab79eedc62d7fbce118d2229
title: Azure Service Bus Connector 3.8
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/microsoft-azure-sb-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/microsoft-azure-sb-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2bad4e252437afcc99fd0ec6f4d38ef9542a8f5856836be2d810810e8fe959f5
description: MuleSoft Documentation Site
products:
  - Azure Service Bus Connector
release: "3.8"
latest: true
---
---
product: Azure Service Bus Connector
version: 3.8
is-latest-version: true
---

# Azure Service Bus Connector 3.8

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

- [Studio Configuration](https://docs.mulesoft.com/microsoft-azure-sb-connector/latest/azure-service-bus-connector-studio)

- [Examples](https://docs.mulesoft.com/microsoft-azure-sb-connector/latest/azure-service-bus-connector-examples), which provides one or more use cases for the
  connector.

- Advanced user

- Read the following:

- [XML and Maven Support](https://docs.mulesoft.com/microsoft-azure-sb-connector/latest/azure-service-bus-connector-xml-maven)

- [Examples](https://docs.mulesoft.com/microsoft-azure-sb-connector/latest/azure-service-bus-connector-examples) topics

## Authentication Types

Azure Service Bus Connector supports the following connection types to connect to Azure:

- Shared Access Signature (SAS)

- Azure Active Directory (AAD)

For information about configuring these authentication types, see
[Using Anypoint Studio to Configure Azure Service Bus Connector](https://docs.mulesoft.com/microsoft-azure-sb-connector/latest/azure-service-bus-connector-studio).

## Next Step

After you complete the prerequisites and experiment with templates and examples, you are ready to
create an app and configure the connector using
[Anypoint Studio](https://docs.mulesoft.com/microsoft-azure-sb-connector/latest/azure-service-bus-connector-studio).

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Use Exchange to Discover Connectors, Templates, and Examples](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)

- [Azure Service Bus Connector Release Notes](https://docs.mulesoft.com/release-notes/connector/azure-service-bus-connector-release-notes-mule-4)

- [Azure Service Bus Management Connector](https://docs.mulesoft.com/azure-service-bus-management-connector/latest/)

- [Azure Service Bus Connector on Exchange](https://anypoint.mulesoft.com/exchange/com.mulesoft.connectors/mule-azure-service-bus-connector/)

- [Salesforce Help](https://help.salesforce.com)
