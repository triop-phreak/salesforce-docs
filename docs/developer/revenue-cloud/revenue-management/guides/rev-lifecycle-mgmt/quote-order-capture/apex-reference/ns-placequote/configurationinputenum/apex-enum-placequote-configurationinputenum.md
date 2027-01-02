---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ccf365c5b9d827d717e1e1c00db34ac09b0f1d3ff33ac554fcd7f188c34e288
title: ConfigurationInputEnum Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/apex-reference/ns-placequote/configurationinputenum/apex-enum-placequote-configurationinputenum.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-enum-placequote-configurationinputenum.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60ca8487b564c1f5346dac265edbbdc56dc649200a2f6747ab1671df9d9e9de5
products:
  - Revenue Cloud
---

# ConfigurationInputEnum Enum

Specifies the configuration input for the request to place a quote.

## Usage

Use these enum values for the `configurationInputEnum` property in the [PlaceQuoteRLMApexProcessor](https://developer.salesforce.com/docs/revenue/revenue-management/placequoterlmapexprocessor/apex-class-placequote-placequoterlmapexprocessor.md) class.

## Enum Values

The `placequote.ConfigurationInputEnum` enum has these values.

|Value|Description|
|-----|-----------|
|`RunAndAllowErrors`|Run the configuration and proceed with order ingestion upon encountering any configuration errors.|
|`RunAndBlockErrors`|Run the configuration and block order ingestion upon encountering any configuration errors.|
|`Skip`|Skip the configuration execution.|

Example `RunAndAllowErrors`:



Example `RunAndBlockErrors`:



Example `Skip`:



