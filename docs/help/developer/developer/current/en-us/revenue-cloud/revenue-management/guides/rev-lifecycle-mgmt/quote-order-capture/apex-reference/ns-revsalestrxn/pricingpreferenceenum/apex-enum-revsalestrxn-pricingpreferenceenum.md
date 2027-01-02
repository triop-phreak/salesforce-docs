---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2cfc006253ae5ab4ab9daa12cda18e02bb84721bd855fa95b5d41eeb7e76db6
title: PricingPreferenceEnum Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/apex-reference/ns-revsalestrxn/pricingpreferenceenum/apex-enum-revsalestrxn-pricingpreferenceenum.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-enum-revsalestrxn-pricingpreferenceenum.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e13400865d1e1d7cfa39565ae9ad7bcd53879c50ef98fc5ee3d7e95493a9ef2b
products:
  - Revenue Cloud
---

# PricingPreferenceEnum Enum

Specifies the pricing preference during the creation of a sales transaction.

## Usage

Used by the [PlaceSalesTransactionExecutor](https://developer.salesforce.com/docs/revenue/revenue-management/placesalestransactionexecutor/apex-class-revsalestrxn-placesalestransactionexecutor.md) class.

## Enum Values

The `RevSalesTrxn.PricingPreferenceEnum` enum includes these values.

|Value|Description|
|-----|-----------|
|`Force`|Specifies to enforce pricing during the creation of sales transactions.|
|`Skip`|Specifies to skip pricing during the creation of sales transactions.|
|`System`|Specifies the system to determine whether a pricing calculation is required. The default value is `System`.|

Example `Force`:



Example `Skip`:



Example `System`:



