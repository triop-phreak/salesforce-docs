---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6cea8ea510279b5b09324e594be5d2385f776cbe81a7c9a0b6210d0e515901f
title: Qualified Products Filter Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/requests/connect-requests-qualified-products-filter-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-qualified-products-filter-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 641c44915138ef8d2820d192ce890b629774ba63d595ca7d8bf5ce8f70c64838
products:
  - Life Sciences
---

# Qualified Products Filter Input

Filter that limits qualified products by product type.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`productType`|String|Returns only products of this type. Valid values are `LifeSciMarketableProduct` and `Product2`. Values aren't case-sensitive. If you omit this property, all product types are returned.|Optional|69.0|
