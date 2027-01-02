---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4a459ea87916b90f42bf7f51f05f7a12f9018a49b62248a31161bb3c13ba5c2f
title: NetSuite Connector 13.0
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/netsuite-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/netsuite-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e371e8123dc5c6428f7ae6ec8e0f83576d2b99cfd200798e5193dada94b385a0
description: MuleSoft Documentation Site
products:
  - NetSuite Connector
release: "13.0"
latest: true
---
---
product: NetSuite Connector
version: 13.0
is-latest-version: true
---

# NetSuite Connector 13.0

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for NetSuite (NetSuite Connector) synchronizes data and automates business
processes between NetSuite and third-party applications, either on-premises or in the cloud.
NetSuite provides cloud-based business management software that helps companies manage core business
processes, ERP financials, CRM, e-commerce, inventory, and more.

NetSuite Connector provides the following features:

- SOAP-based integration

  NetSuite Connector 11.0 and later does not support REST-based operations.

- Generation of NetSuite business objects

- Different authentication levels

- Error-handling support

For compatibility information and fixed issues, see the
[NetSuite Connector Release Notes](https://docs.mulesoft.com/release-notes/connector/netsuite-connector-release-notes-mule-4).

## Before You Begin

To use this connector, you must be familiar with:

- The NetSuite API

- Anypoint connectors

- Mule runtime engine (Mule)

- Elements and global elements in a Mule flow

- Creating a Mule app using Anypoint Studio or Anypoint Code Builder

Before creating an app, you must have:

- Credentials to access NetSuite Web Services

- Anypoint Studio or Anypoint Code Builder

## Common Use Cases for the Connector

- Quote-to-Cash

  Improve cash flow, remove manual order entries, and minimize order errors by leveraging realtime
  integrations to connect and synchronize data about your customer’s intent to buy from your CRM
  application, such as Salesforce, into its realization of revenue in NetSuite ERP.

- Invoice-to-Reconciliation

  Automate your Accounts Receivable (A/R) process by automatically applying bank payments against
  invoices in NetSuite for real-time A/R processing. Streamline accounts payable by automating
  payment file transfers between NetSuite and your banks.

- Hire-to-Retire

  Build a single view of your employees with realtime synchronization of employee information
  between Netsuite and your Human Capital Management (HCM) services, such as Workday, Oracle HCM,
  PeopleSoft, and so on. Automatically trigger employee onboarding processes such as ordering
  computer equipment, uniforms, system access setup, and so on, while reversing the process upon
  retirement.

## Authentication types

NetSuite connections use token-based authentication, which uses either a consumer key and token ID
or secret pairs to authenticate.

For information about configuring this authentication type, see
[Using Anypoint Studio to Configure NetSuite Connector](https://docs.mulesoft.com/netsuite-connector/latest/netsuite-studio-configure).

## Using Exchange Templates and Examples

[Anypoint Exchange](https://www.mulesoft.com/exchange/) provides the following templates that you
can use as starting points for your apps:

- [Retrieve a List of Customers from NetSuite](https://www.mulesoft.com/exchange/org.mule.examples/get-customer-list-from-netsuite/)

- [Salesforce and NetSuite Opportunity Aggrgation](https://www.mulesoft.com/exchange/org.mule.templates/template-sfdc2nets-opportunity-aggregation/)

## Next Step

After you complete the prerequisites, you are ready to create your own app and configure the
connector using [Anypoint Studio](https://docs.mulesoft.com/netsuite-connector/latest/netsuite-studio-configure).

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Use Exchange to Discover Connectors, Templates, and Examples](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)

- [Salesforce Help](https://help.salesforce.com)
