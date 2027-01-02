---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a91b87d816df6dc6142566cb1882c1caa78eb417af3b7d9fad7afd3a9bdd0b0b
title: Amazon EC2 Connector 3.1
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/amazon-ec2-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/amazon-ec2-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 573ccac2c17a1ef88f549b000a0d7fcbb4401d6a901e9f22c0f7797175c22fbd
description: MuleSoft Documentation Site
products:
  - Amazon EC2 Connector
release: "3.1"
latest: true
---
---
product: Amazon EC2 Connector
version: 3.1
is-latest-version: true
---

# Amazon EC2 Connector 3.1

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for Amazon EC2 (Amazon EC2 Connector) provides connectivity to the Amazon Elastic
Compute Cloud (Amazon EC2) API, enabling you to interface with Amazon EC2 to launch as many or as
few virtual servers as you need, configure security and networking, and manage storage.

## Before You Begin

To use Amazon EC2 Connector, you must be familiar with:

- The Amazon EC2 API

- Anypoint Connectors

- Mule runtime engine (Mule)

- Elements and global elements in a Mule flow

- Creating a Mule app using Anypoint Studio or Anypoint Code Builder

Before creating an app, you must have:

- AWS Identity and Access Management (IAM) user account credentials

- A secret access key to IAM

- Access to EC2 via the AWS cloud

## Common Use Cases for the Connector

Common use cases for the connector include:

- Creating an EBS volume to attach to an instance in the same availability zone

- Attaching an EBS volume to a running or stopped Amazon EC2 instance

- Restarting an Amazon EBS-backed AMI that you’ve previously stopped

- Stopping an Amazon EC2 instance

## Audience

- New users, read:

  - [Using Anypoint Studio to Configure the Connector](https://docs.mulesoft.com/amazon-ec2-connector/latest/amazon-ec2-connector-studio) to create your
    Mule app

  - [Examples](https://docs.mulesoft.com/amazon-ec2-connector/latest/amazon-ec2-connector-examples), which provide one or more use cases for the connector

- Advanced users, read:

  - [XML and Maven Support](https://docs.mulesoft.com/amazon-ec2-connector/latest/amazon-ec2-connector-xml-maven)

  - [Examples](https://docs.mulesoft.com/amazon-ec2-connector/latest/amazon-ec2-connector-examples), which provides one or more use cases for the
    connector

## Authentication Types

Amazon EC2 Connector connections use the following authentication types:

- Basic

  Uses a session token provided by Amazon STS to connect to Amazon EC2

- Role

  Uses the Amazon role ARN that uniquely identifies the role to allow cross-account access

For information about configuring these authentication types, see
[Using Anypoint Studio to Configure Amazon EC2](https://docs.mulesoft.com/amazon-ec2-connector/latest/amazon-ec2-connector-studio).

## Next Step

After you complete the prerequisites and try the examples, you are ready to create your own app and
configure the connector using
[Using Anypoint Studio to Configure Amazon EC2 Connector](https://docs.mulesoft.com/amazon-ec2-connector/latest/amazon-ec2-connector-studio).

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Use Exchange to Discover Connectors, Templates, and Examples](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)

- [Amazon EC2 Connector Reference](https://docs.mulesoft.com/amazon-ec2-connector/latest/amazon-ec2-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
