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

- [Introduction to Anypoint Connectors](../../connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
