---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce81b6d6f73ec0996114f116f874a9cfda212b422eff3e601e97112b83bd14c7
title: ConnectApi.ProductPrice
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-product-price.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-price.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6e6a5f29eaa150a8a93402ff3507c05b9b456a06458fdf35dc5539c057cb758
products:
  - Salesforce Platform
---

# ConnectApi.ProductPrice

Pricing information for a product.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`currencyIsoCode`|String|Three-letter ISO 4217 currency code associated with the product.<br/>Products are priced using the currency for the buyer account or guest buyer profile. If your store doesn’t support the currency for the buyer account or guest buyer profile, products are priced using the default currency for your store.|49.0|
|`listPrice`|String|List price for the product.|49.0|
|`lowestUnitPrice`|String|Lowest unit price for the product.|49.0|
|`priceAdjustment`|[`ConnectApi.​PriceAdjustment​Schedule`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-price-adjustment-schedule.md)|Price adjustment schedule for the product. If a product selling model ID is specified in a request parameter, this property is empty.|49.0|
|`pricebookEntryId`|String|ID of the price book entry. If a product selling model ID is specified in a request parameter, this property is empty.|49.0|
|`productPriceEntries`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.ProductPriceEntry`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-price-entry.md)>|List of line item prices for the product.|56.0|
|`unitPrice`|String|Unit price for the product. If a product selling model ID is specified in a request parameter, this property is empty.|49.0|

