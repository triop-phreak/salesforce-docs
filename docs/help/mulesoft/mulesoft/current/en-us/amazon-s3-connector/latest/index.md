---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0cb5c56a8b2c2ea4234c4d2f5f5c26a27e8ff5d5dcb2adf243d208c54fb4d6ac
title: Amazon S3 Connector 8.0
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/amazon-s3-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/amazon-s3-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 98fe6d2385789fb619ae2e235ad2fce4a8f6a098b81f77725593bb3fc20394f2
description: MuleSoft Documentation Site
products:
  - Amazon S3 Connector
release: "8.0"
latest: true
---
---
product: Amazon S3 Connector
version: 8.0
is-latest-version: true
---

# Amazon S3 Connector 8.0

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for Amazon S3 (Amazon S3 Connector) provides connectivity to the Amazon S3 API,
enabling you to interface with Amazon S3 to store objects, download and use data with other AWS
services, and build applications that require internet storage.

Instant access to the Amazon S3 API enables seamless integrations between Amazon S3 and other
databases, CMS applications such as Drupal, and CRM applications such as Salesforce. Use Amazon S3
to store and retrieve any amount of data at any time, from anywhere on the web. You can accomplish
these tasks by using the simple and intuitive web interface of the AWS Management Console.

AWS SDK for Java provides a Java API for AWS infrastructure services. The Amazon S3 connector is
built using the SDK for Java.

For compatibility information and fixed issues, see the
[Amazon S3 Connector Release Notes](https://docs.mulesoft.com/release-notes/connector/amazon-s3-connector-release-notes-mule-4).

For a major release, see [Upgrading and Migrating](https://docs.mulesoft.com/amazon-s3-connector/latest/amazon-s3-connector-upgrade-migrate).

## About Connectors

Anypoint connectors are Mule runtime engine extensions that enable you to connect to APIs and
resources on external systems, such as Salesforce, Amazon S3, ServiceNow, and Twitter.

## Before You Begin

To use this connector, you must be familiar with:

- The Amazon S3 API

- Anypoint Connectors

- Mule runtime engine (Mule)

- Elements and global elements in a Mule flow

- Creating a Mule app using Anypoint Studio or Anypoint Code Builder

Before creating an app, you must have:

- Credentials to access the Amazon S3 target resource

- Anypoint Platform

- Anypoint Studio or Anypoint Code Builder

- Amazon Web Services

- AWS Identity and Access Management (IAM) credentials

> [!NOTE] For the Amazon S3 operations to work, you need to enable or update the subset of the
> overall list of actions in the Amazon S3 bucket to specify that the AWS account has access these
> actions.

## Common Use Cases for the Connector

Common use cases for Amazon S3 Connector include:

- **Storage Service**

  Store, access, download, retrieve, or display data. For example, you can store an image from a URL
  in Amazon S3 and then retrieve and display the image, or create an image link in Amazon S3 and
  then update the status and image link on Twitter.

- **App-Building with Native Cloud-Based Storage**

  Connect your applications to scalable Amazon S3 buckets and build applications that require
  internet storage.

- **Data Backup and Archive**

  Create seamless integrations between Amazon S3 and other databases, CMS applications such as
  Drupal, CRM applications such as Salesforce, ERP systems, EDI systems, or fulfillment systems, and
  archive necessary data.

- **Business Intelligence**

  Drive business intelligence and optimize operational outcomes by leveraging Amazon S3 as a data
  lake and extract valuable insights using query-in-place, analytics, and machine learning tools.

For examples of these use cases, refer to
[Amazon S3 Connector Examples](https://docs.mulesoft.com/amazon-s3-connector/latest/amazon-s3-connector-examples).

## Authentication Types

Amazon S3 connections use the following authentication type:

- Connection (S3)

  Uses the S3 connection type, which covers both the Basic and Role connections.

For information about configuring this authentication type, see
[Using Anypoint Studio to Configure Amazon S3](https://docs.mulesoft.com/amazon-s3-connector/latest/amazon-s3-connector-studio).

## Next Step

After you complete the prerequisites, you are ready to create your own app and configure the
connector using [Anypoint Studio](https://docs.mulesoft.com/amazon-s3-connector/latest/amazon-s3-connector-studio).

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Use Exchange to Discover Connectors, Templates, and Examples](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)

- [Salesforce Help](https://help.salesforce.com)
