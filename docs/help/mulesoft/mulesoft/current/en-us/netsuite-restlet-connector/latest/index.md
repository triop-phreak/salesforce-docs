---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 611c7d9cef44909b19683245cf91d4456ddeb36e504bb2d486541e40b02f1cfa
title: NetSuite Restlet Connector 1.0
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/netsuite-restlet-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/netsuite-restlet-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7aa3eca6747d2a4a1addc5e5e3a1e86b2e9c25d1448902e8a8f6de91b7e770d0
description: MuleSoft Documentation Site
products:
  - NetSuite Restlet Connector
release: "1.0"
latest: true
---
---
product: NetSuite Restlet Connector
version: 1.0
is-latest-version: true
---

# NetSuite Restlet Connector 1.0

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for NetSuite Restlet (NetSuite Restlet Connector) synchronizes data and automates
business processes between NetSuite and third-party applications, either on-premises or in the
cloud. NetSuite provides cloud-based business management software that helps companies manage core
business processes, ERP financials, CRM, e-commerce, inventory, and more.

NetSuite Restlet Connector provides the following features:

- Generation of NetSuite business objects

- Different authentication levels

- Error-handling support

- Access to NetSuite using REST calls to RESTlets that expose APIs created with SuiteScript

For compatibility information and fixed issues, see the NetSuite Restlet Connector Release Notes.

## Before You Begin

To use this connector, you must be familiar with:

- The NetSuite API

- Anypoint connectors

- Mule runtime engine (Mule)

- Elements in a Mule flow

- Global elements

- How to create a Mule app using Anypoint Studio

You must also have a NetSuite account with the Web Services features enabled.

## Connection Types

> [!NOTE] NetSuite Restlet Connector supports OAuth 1.0 only.

NetSuite Restlet connections use the following authentication types:

- Restlet Login

  Authenticates to NetSuite by invoking login

- Restlet Token

  Authenticates to NetSuite by using either a consumer and token key or secret pairs, which are
  established within the NetSuite environment

For information about configuring authentication types, refer to
[Configure a Global Element for the Connector](https://docs.mulesoft.com/netsuite-restlet-connector/latest/netsuite-restlet-studio-configure#configure-global-element).

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Use Exchange to Discover Connectors, Templates, and Examples](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)

- [NetSuite Restlet Reference](https://docs.mulesoft.com/netsuite-restlet-connector/latest/netsuite-restlet-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
