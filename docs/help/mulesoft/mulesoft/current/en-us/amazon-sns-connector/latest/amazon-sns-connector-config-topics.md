---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6065716eb620d0668a64f24e5b0c5063fcdbe44e1451761198807fefce2de999
title: Amazon SNS 4.8 Additional Configuration Information
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/amazon-sns-connector/latest/amazon-sns-connector-config-topics.md
canonical_url: https://docs.mulesoft.com/amazon-sns-connector/latest/amazon-sns-connector-config-topics
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 75dba24f9b16b5e321acf676f07e47d29bd6e26fc5498a6e3c3b79725254d156
description: MuleSoft Documentation Site
products:
  - Amazon SNS Connector
release: "4.8"
latest: true
---
---
product: Amazon SNS Connector
version: 4.8
is-latest-version: true
---

# Amazon SNS 4.8 Additional Configuration Information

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
