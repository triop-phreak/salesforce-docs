---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d2bf92004ca031e227cb2af442ddb2d50dcc170216d4a9461fa1a6e49161e95b
title: Amazon Lambda Connector 1.0
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/amazon-lambda-connector/1.0/index.md
canonical_url: https://docs.mulesoft.com/amazon-lambda-connector/1.0/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c1d803aaf9508daa7def9b442449daa8532514daf972a72badb6c101ff4afeaa
description: MuleSoft Documentation Site
products:
  - Amazon Lambda Connector
release: "1.0"
latest: false
---
---
product: Amazon Lambda Connector
version: 1.0
---

# Amazon Lambda Connector 1.0

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for Amazon Lambda (Amazon Lambda Connector) enables you to execute AWS Lambda
operations within your Mule flows. You can then use the response of the Lambda operation to process
another Mule flow as needed.

For compatibility information and fixed issues, see the Amazon Lambda Release Notes.

## Before You Begin

To use this connector, you must be familiar with:

- The AWS Lambda API

- Anypoint Connectors

- Mule runtime engine (Mule)

- Elements and global elements in a Mule flow

- Creating a Mule app using Anypoint Studio or Anypoint Code Builder

Before creating an app, you must have:

- AWS Identity and Access Management (IAM) access key credentials

- Access to the AWS Lambda target resource

- Anypoint Studio version 7.3 or later

## Common Use Case for the Connector

When your app manages large amounts of streaming data from various sources, Amazon Lambda Connector
enables you to send the data stream to an AWS Lambda application that is specifically designed to
quickly pull and process the required information. This enables you to manage necessary realtime
tasks without slowing down your main application.

## Authentication Types

AWS Lambda Connector supports AWS Lambda authentication.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Use Exchange to Discover Connectors, Templates, and Examples](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)

- [Salesforce Help](https://help.salesforce.com)
