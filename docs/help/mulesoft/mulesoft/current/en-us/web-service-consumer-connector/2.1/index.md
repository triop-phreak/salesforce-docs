---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d61e0d53a776e01beabf1593f81f0af42c565871fac621bb246001c1c7569e4b
title: Web Service Consumer Connector 2.1
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/web-service-consumer-connector/2.1/index.md
canonical_url: https://docs.mulesoft.com/web-service-consumer-connector/2.1/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7ef2add519cc81ef8af8578ad0d5947f30a471270dc84a7d127657ef783c7ab8
description: MuleSoft Documentation Site
products:
  - Web Service Consumer Connector
release: "2.1"
latest: false
---
---
product: Web Service Consumer Connector
version: 2.1
---

# Web Service Consumer Connector 2.1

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
using [Anypoint Studio](https://docs.mulesoft.com/web-service-consumer-connector/2.1/web-service-consumer-studio).

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Use Exchange to Discover Connectors, Templates, and Examples](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)

- [Web Service Consumer in Exchange](https://anypoint.mulesoft.com/exchange/org.mule.connectors/mule-wsc-connector/)

- [Salesforce Help](https://help.salesforce.com)
