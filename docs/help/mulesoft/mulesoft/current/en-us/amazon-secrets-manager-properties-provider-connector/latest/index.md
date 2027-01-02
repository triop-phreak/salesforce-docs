---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 81dcf2c378acf4787841314aa28b282753c71df35707c5f726473777cf6a61c1
title: Amazon Secrets Manager Properties Provider 1.2
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/amazon-secrets-manager-properties-provider-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/amazon-secrets-manager-properties-provider-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bd0e0c89661591c672773cfe1c5bdd85709363d13613e7b5f8444186d9a53a4e
description: MuleSoft Documentation Site
products:
  - Amazon Secrets Manager Properties Provider
release: "1.2"
latest: true
---
---
product: Amazon Secrets Manager Properties Provider
version: 1.2
is-latest-version: true
---

# Amazon Secrets Manager Properties Provider 1.2

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Amazon Secrets Manager Properties Provider is a configuration that enables you to retrieve your
secrets from Amazon Secrets Manager cloud service before your Mule app runs.

For information about compatibility and fixed issues, refer to the Amazon Secrets Manager Properties
Provider Release Notes.

## Before You Begin

To use this properties provider, you must be familiar with:

- AWS Secrets Manager

- Anypoint Connectors

- Mule runtime engine (Mule)

- Elements and global elements in a Mule flow

- How to create a Mule app using Anypoint Studio

Before creating an app, you must have:

- Mule Enterprise Edition

- Credentials to access the AWS Secrets

- Anypoint Platform

- Anypoint Studio or Anypoint Code Builder

## Common Use Cases for the Properties Provider

With AWS Secrets Manager Properties Provider, you can:

- Configure values from AWS Secrets Manager for Mule applications.

- Retrieve secrets for SaaS applications as part of the source or operation.

- Specify the name of the secret to retrieve.

- Authenticate to AWS using the available options from the AWS SDK IAM, default provider chain, or
  Basic Authentication.

- Specify the AWS server or region to connect to the appropriate server for your business unit.

- Route AWS Secrets Manager and AWS STS calls through custom endpoints, such as an AWS VPC interface
  endpoint (AWS PrivateLink) or a local testing service such as LocalStack.

- Be notified about errors while connecting to AWS.

- Be notified about errors while retrieving secrets from AWS.

## See Also

- [Amazon Secrets Manager Properties Provider Examples](https://docs.mulesoft.com/amazon-secrets-manager-properties-provider-connector/latest/amazon-secrets-manager-examples)

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Use Exchange to Discover Connectors, Templates, and Examples](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)

- [Amazon Secrets Manager Properties Provider Reference](https://docs.mulesoft.com/amazon-secrets-manager-properties-provider-connector/latest/amazon-secrets-manager-properties-provider-reference)

- [Salesforce Help](https://help.salesforce.com)
