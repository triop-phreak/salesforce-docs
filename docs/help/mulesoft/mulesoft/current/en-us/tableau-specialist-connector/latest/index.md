---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c29dc87a23fdc1c973199eed2694c55f13588ce31898096a9872847866100a6d
title: Tableau Connector 1.1
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/tableau-specialist-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/tableau-specialist-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 439558bed7c181c07995e4de09a78033acdc400837b2eb572e325de7bbbecfea
description: MuleSoft Documentation Site
products:
  - Tableau Connector
release: "1.1"
latest: true
---
---
product: Tableau Connector
version: 1.1
is-latest-version: true
---

# Tableau Connector 1.1

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for Tableau (Tableau Connector) enables you to integrate and transform data from
applications to build visualizations. This connector exposes operations provided by the Tableau API.

For information about compatibility and fixed issues, refer to the Tableau Connector Release Notes.

## Before You Begin

To use this connector, you must be familiar with:

- The Tableau Connector’s API

- Anypoint Connectors

- Mule runtime engine (Mule)

- Elements and global elements in a Mule flow

- How to create a Mule app using Anypoint Studio

Before creating an app, you must have:

- Credentials to access the Tableau target resource

- Anypoint Platform

- Anypoint Studio or Anypoint Code Builder

## Common Use Cases for the Connector

Some common use cases for Tableau Connector include:

- Visualizing data from a Zendesk or Salesforce endpoint.

- Cleaning, preparing, and curating data to power flows.

- Analyzing product sales trends based on a region using a Tableau mapping.

- Importing data as a Tableau Data Extract (TDE) file to create interactive dashboards that work in
  real time.

## Connection Types

Tableau connections use the following authentication types:

- Hyper Configuration

  - Hyper Connection

- Rest Configuration

  - Basic Authentication

  - PAT Authentication

> [!NOTE] Hyper Configuration requires you to provide a path to the hyperd executable file. It is
> not possible to use Hyper Configuration and its operations in CloudHub because CloudHub does not
> allow executing external code due to security reasons.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Use Exchange to Discover Connectors, Templates, and Examples](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)

- [Tableau Connector Reference](https://docs.mulesoft.com/tableau-specialist-connector/latest/tableau-specialist-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
