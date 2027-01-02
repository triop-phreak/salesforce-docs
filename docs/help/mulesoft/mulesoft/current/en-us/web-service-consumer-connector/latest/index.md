---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 441e418fdca09e240fbbaf08319812670a884115a4aabc893b4b585a3d2c13c4
title: Web Service Consumer Connector 3.0
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/web-service-consumer-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/web-service-consumer-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f016518f2c26a7f7355c90b86738827fdd6e2efa5074f16de75730adee4fa515
description: MuleSoft Documentation Site
products:
  - Web Service Consumer Connector
release: "3.0"
latest: true
---
---
product: Web Service Consumer Connector
version: 3.0
is-latest-version: true
---

# Web Service Consumer Connector 3.0

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for Web Service Consumer (Web Service Consumer Connector) consumes a SOAP web
service from a Mule app to acquire data from an external source. In many cases, you can use Anypoint
Connector for Workday (Workday Connector) or Anypoint Connector for ServiceNow (ServiceNow
Connector) to connect to a service provider, however, when no connector is available for a specific
web service, the easiest way to consume the service is to use the Web Service Consumer Connector.

The main features of the connector include:

- Ability to consume DOC literal web services

- Use of SOAP multipart messages

- Use of SOAP headers

- Support for a DataSense for SOAP headers, SOAP body, and attachments

- Use of embedded DataWeave transformations inside the operation

- Support for a unified experience for SOAP with attachments and MTOM handling

- Custom HTTP configuration as a transport

- Support for Web Service Security (WS Security)

> [!NOTE] Web Service Consumer Connector doesn’t support RPC WSDLs (Remote procedure call Web
> Service Descripting Language).

## Before You Begin

To use this connector, you must be familiar with:

- SOAP and WSDLs

- Anypoint Connectors

- Mule runtime engine (Mule)

- Elements in a Mule flow

- Global elements

- DataWeave

- Creating a Mule app using Anypoint Studio

Before creating an app, you must have access to Anypoint Studio.

## Next Step

After you complete the prerequisites, you are ready to create an app and configure the connector
using [Anypoint Studio](https://docs.mulesoft.com/web-service-consumer-connector/latest/web-service-consumer-studio).

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Use Exchange to Discover Connectors, Templates, and Examples](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)

- [Web Service Consumer in Exchange](https://anypoint.mulesoft.com/exchange/org.mule.connectors/mule-wsc-connector/)

- [Salesforce Help](https://help.salesforce.com)
