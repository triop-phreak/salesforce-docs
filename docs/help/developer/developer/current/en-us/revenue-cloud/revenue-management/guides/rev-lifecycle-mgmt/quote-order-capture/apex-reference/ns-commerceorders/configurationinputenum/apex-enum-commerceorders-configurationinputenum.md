---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 45217c5bfe5ac90b0966ffb89c49af0025e19b8a03be645168b20ad8f4fc9951
title: ConfigurationInputEnum Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/apex-reference/ns-commerceorders/configurationinputenum/apex-enum-commerceorders-configurationinputenum.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-enum-commerceorders-configurationinputenum.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b782a02fa2b8d22e44c9175241c65b02b21c928ec3f5853559c89bc3c07e7c3
products:
  - Revenue Cloud
---

# ConfigurationInputEnum Enum

Specifies the configuration input for the request to place an order.

## Usage

Use these enum values for the `configurationInputEnum` property in the [PlaceOrderExecutor Class](https://developer.salesforce.com/docs/revenue/revenue-management/placeorderexecutor/apex-class-commerceorders-placeorderexecutor.md)

## Enum Values

The `commerceorders.ConfigurationInputEnum` enum has these values.

|Value|Description|
|-----|-----------|
|`RunAndAllowErrors`|Run the configuration and proceed with order ingestion upon encountering any configuration errors.|
|`RunAndBlockErrors`|Run the configuration and block order ingestion upon encountering any configuration errors.|
|`Skip`|Skip the configuration execution.|

Example `RunAndAllowErrors`:



Example `RunAndBlockErrors`:



Example `Skip`:



