---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d01ec3ab8b4847474128b44518509df48c8d54c7bfaedd013d0c2982013efc3
title: CatalogRatesPreferenceEnum Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/apex-reference/ns-commerceorders/catalogratespreferenceenum/apex-enum-commerceorders-catalogratespreferenceenum.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-enum-commerceorders-catalogratespreferenceenum.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31c55c16abae951ea317d7f6ef78e6300c9ba4e1dd4cf9d536531e60f87ee958
products:
  - Revenue Cloud
---

# CatalogRatesPreferenceEnum Enum

Specifies the rate card entries defined in the catalog that must be fetched for order items, with usage-based selling during the order creation process.

## Usage

This enum is available when the Usage-Based Selling feature is enabled.

## Enum Values

The `commerceorders.CatalogRatesPreferenceEnum` enum includes these values.

|Value|Description|
|-----|-----------|
|`Fetch`|Retrieves the rate card entries defined in the catalog for order items during the order creation process.|
|`Skip`|Skips the retrieval of rate card entries for order items during the order creation process. The default value is `Skip`.|

Example `Fetch`:



Example `Skip`:



