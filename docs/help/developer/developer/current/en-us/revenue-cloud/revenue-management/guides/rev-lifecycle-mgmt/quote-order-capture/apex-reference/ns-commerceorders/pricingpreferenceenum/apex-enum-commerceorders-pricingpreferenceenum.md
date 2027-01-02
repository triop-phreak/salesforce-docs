---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 41be11fcab6f0a76628577bfa3242a7bef3bddd77063945b5bf7b43ce17353dd
title: PricingPreferenceEnum Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/apex-reference/ns-commerceorders/pricingpreferenceenum/apex-enum-commerceorders-pricingpreferenceenum.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-enum-commerceorders-pricingpreferenceenum.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c15cab462274fcefe959153b6e6ac5efd59b49c086d027614b9ebced68989261
products:
  - Revenue Cloud
---

# PricingPreferenceEnum Enum

Specifies the pricing preference during the create order process.

## Usage

Used by the [PlaceOrderExecutor](https://developer.salesforce.com/docs/revenue/revenue-management/placeorderexecutor/apex-class-commerceorders-placeorderexecutor.md) class.

## Enum Values

The `commerceorders.PricingPreferenceEnum` enum includes these values.

|Value|Description|
|-----|-----------|
|`Force`|Enforce pricing during the order ingestion process.|
|`Skip`|Skip pricing during the order ingestion process.|
|`System`|Determine whether a pricing calculation is required.|

Example `Force`:



Example `Skip`:



Example `System`:



