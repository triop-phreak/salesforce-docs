---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f0068d7d8ea70a8165f388ed7d635a183bd2206f01468f7277d86c89bc3a1155
title: Microsoft OneDrive Connector 1.2
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/microsoft-onedrive-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/microsoft-onedrive-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c5080efa2019236707f5bdcb7600d897a76ee489260dac235a8a704ddd240776
description: MuleSoft Documentation Site
products:
  - Microsoft OneDrive Connector
release: "1.2"
latest: true
---
---
product: Microsoft OneDrive Connector
version: 1.2
is-latest-version: true
---

# Microsoft OneDrive Connector 1.2

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for Microsoft OneDrive (OneDrive Connector) enables you to access Microsoft Graph
APIs to provide a unified programmability model that you can use to access the tremendous amount of
data in Microsoft 365, Windows 10, and Enterprise Mobility + Security.

For compatibility information and fixed issues, see the Microsoft OneDrive Connector Release Notes.

## Before You Begin

To use this connector, you must be familiar with:

- Microsoft Graph API 1.0

- Anypoint Connectors

- Mule runtime engine (Mule)

- Elements and global elements in a Mule flow

- Creating a Mule app using Anypoint Studio or Anypoint Code Builder

Before creating an app, you must have:

- Credentials to access the target resource

- Anypoint Studio or Anypoint Code Builder

## Common Use Cases for the Connector

Some common use cases for OneDrive Connector include:

- Sales Operations

  - When a sales contract comes in through the Salesforce CRM system, upload the contract to
    OneDrive and collaboratively review the contract with the Deal Desk. You can assign approval
    tasks to notify the contract owner when a contract is approved or rejected.

  - When a new budget proposal or customer invoice is generated, upload the documents to OneDrive
    and collaborate with the accounting team for their review. You can assign tasks to notify the
    invoice owner when an invoice is approved or rejected.

  - When an opportunity is closed (won), create a folder structure in OneDrive based on a predefined
    template.

- Employee onboarding and offboarding

  - When new employees start their jobs, existing resources can be shared with them via OneDrive.

  - Create a new folder in OneDrive and share it with the new employee so they can upload documents
    to it.

  - After an employee leaves the company, all documents used or uploaded can be moved or deleted
    (GDPR).

- Health care  
  Share sensitive patient data with the departments that are allowed to access the information by
  using OneDrive to share the files, and allow access to the relevant parties.

## Authentication Types

OneDrive Connector uses the following authentication methods:

- OAuth 2.0 authorization code grant connection type, which is used in applications that are
  installed on a device to gain access to protected resources.

- OAuth 2.0 client credentials grant, which uses the identity of the application to access
  web-hosted resources.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Use Exchange to Discover Connectors, Templates, and Examples](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)

- [Microsoft OneDrive Connector Reference](https://docs.mulesoft.com/microsoft-onedrive-connector/latest/microsoft-onedrive-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
