---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7c7d86ed926d0e58106cd62cff8d4601705d3b9e7ae11ce0078b975904fd5ed
title: CatalogRatesPreferenceEnum Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/apex-reference/ns-revsalestrxn/catalogratespreferenceenum/apex-enum-revsalestrxn-catalogratespreferenceenum.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-enum-revsalestrxn-catalogratespreferenceenum.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd6fbe4a95c90edd27da3c6ed87f261d807d5cb95d4c4d124668e4ac53693462
products:
  - Revenue Cloud
---

# CatalogRatesPreferenceEnum Enum

Specifies the rate card entries defined in the catalog that must be fetched for quote line items, with usage-based selling during the place sales transaction process.

## Usage

This enum is available when [Usage Selling](https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_usage_sellling.htm) is enabled.

## Enum Values

The `RevSalesTrxn.CatalogRatesPreferenceEnum` enum includes these values.

|Value|Description|
|-----|-----------|
|`Fetch`|Retrieves the rate card entries defined in the catalog for quote line items during the quote creation process.|
|`Skip`|Skips the retrieval of rate card entries for quote line items during the quote creation process. The default value is `Skip`.|

Example `Fetch`:



Example `Skip`:



