---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bbce67bf5521c3894d50f5bebd257a32371567e42f9942e9a7d5231ff4d7ed78
title: PricingPreferenceEnum Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/apex-reference/ns-placequote/pricingpreferenceenum/apex-enum-placequote-pricingpreferenceenum.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-enum-placequote-pricingpreferenceenum.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5263e2ec387da6e142ea954073432568e5411bf0d0be8c486e38bc5c45148933
products:
  - Revenue Cloud
---

# PricingPreferenceEnum Enum

Specifies the pricing preference during the create quote process.

## Usage

Used by the [PlaceQuoteRLMApexProcessor](https://developer.salesforce.com/docs/revenue/revenue-management/placequoterlmapexprocessor/apex-class-placequote-placequoterlmapexprocessor.md) class.

## Enum Values

The `placequote.PricingPreferenceEnum` enum class includes these values.

|Value|Description|
|-----|-----------|
|`Force`|Enforce pricing during the quote ingestion process.|
|`Skip`|Skip pricing during the quote ingestion process.|
|`System`|Determine whether a pricing calculation is required.|

Example `Force`:



Example `Skip`:



Example `System`:



