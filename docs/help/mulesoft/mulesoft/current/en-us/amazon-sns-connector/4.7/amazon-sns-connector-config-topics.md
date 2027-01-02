---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 27b93fee0fadae204720a75d7b4d0d6175f5bbe3e22040258d2d40d45809585f
title: Amazon SNS 4.7 Additional Configuration Information
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/amazon-sns-connector/4.7/amazon-sns-connector-config-topics.md
canonical_url: https://docs.mulesoft.com/amazon-sns-connector/4.7/amazon-sns-connector-config-topics
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b29e4e9a77d7505d4cd67d4d12c9bc120c46f04c3b8db6234546db01e0e042af
description: MuleSoft Documentation Site
products:
  - Amazon SNS Connector
release: "4.7"
latest: false
---
---
product: Amazon SNS Connector
version: 4.7
---

# Amazon SNS 4.7 Additional Configuration Information

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## IAM User Permissions

To use Amazon SNS Connector for an AWS Identity and Access Management (IAM) user, that user must:

- Be a trusted entity for a specific role with rights to perform the Amazon Security Token Service
  `AssumeRole` action.

- Have at least an `AmazonSNSReadOnlyAccess` policy to perform all SNS Connector read operations.

- Have an `AmazonSNSFullAccess` policy to perform all SNS Connector operations.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
