---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b265b56a3a01f16974a58a5a6e4577138c581a5bd0b30c77ca1725dd31c3da8
title: CatalogRatesPreferenceEnum Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/apex-reference/ns-placequote/catalogratespreferenceenum/apex-enum-placequote-catalogratespreferenceenum.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-enum-placequote-catalogratespreferenceenum.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0312018bcc352840f2b8a3e85c7bebb0917d65b6acdf3931849b9a42be487921
products:
  - Revenue Cloud
---

# CatalogRatesPreferenceEnum Enum

Specifies the rate card entries defined in the catalog that must be fetched for quote line items, with usage-based selling during the quote creation process.

## Usage

This enum is available when the Usage-Based Selling feature is enabled.

## Enum Values

The `placequote.CatalogRatesPreferenceEnum` enum includes these values.

|Value|Description|
|-----|-----------|
|`Fetch`|Retrieves the rate card entries defined in the catalog for quote line items during the quote creation process.|
|`Skip`|Skips the retrieval of rate card entries for quote line items during the quote creation process. The default value is `Skip`.|

Example `Fetch`:



Example `Skip`:



