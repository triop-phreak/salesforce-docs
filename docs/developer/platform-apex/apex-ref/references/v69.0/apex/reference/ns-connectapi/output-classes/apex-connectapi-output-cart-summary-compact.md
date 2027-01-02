---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a283f425e8fe9a4ddd3a5080948206efd380d164123b14879e6d3b864a6a8c7
title: ConnectApi.cartCompactSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-cart-summary-compact.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cart-summary-compact.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc6b8e884c3c62a1d8fbe498a7d4a643c6abc551da825f7d8978a670f10d703b
products:
  - Salesforce Platform
---

# ConnectApi.cartCompactSummary

A compact cart summary for an existing cart. Includes a subset of fields from the cart summary, including the total and unique product counts.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`cartId`|String|ID of the Cart.|64.0|
|`currencyIsoCode`|String|Three-letter ISO 4217 currency code associated with the cart.|64.0|
|`totalProductCount`|String|Total count of items in the cart.|64.0|
|`uniqueProductCount`|Integer|Total count of unique items, or SKUs, in the cart.|64.0|

