---
product: Validation Module
version: 2.0
is-latest-version: true
---

# Validation Module 2.0

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The Validation module verifies that the content of a message in a Mule flow matches specific
criteria. If a message does not meet the defined validation criteria, the validation fails and
returns a validation error, such as `VALIDATION:INVALID_URL`, which is a `ValidationException`.
Based on the specific data you are validating, you can customize the exception message that is
displayed in the logs.

## Prerequisites

To use this module, you must be familiar with:

- Anypoint Connectors

- Mule runtime engine (Mule)

- Elements and global elements in a Mule flow

- Creating a Mule app using Anypoint Studio or Anypoint Code Builder

Before creating an app, you must have access to Anypoint Platform and Anypoint Studio.

## Next Step

After you complete the prerequisites and try the examples, you are ready to create your own app and
configure the connector using [Anypoint Studio](validation-studio-config).

## See Also

- [Introduction to Anypoint Connectors](../../connectors/introduction/introduction-to-anypoint-connectors)

- [Use Exchange to Discover Connectors, Templates, and Examples](../../connectors/introduction/intro-use-exchange)

- [Salesforce Help](https://help.salesforce.com)
