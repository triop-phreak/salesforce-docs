---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c54a5e6d64524570787953a0cdbedf1ec1b25a87ea9bf6489e27181270ff565b
title: Pricing Recipe Valid Elements (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/resources/connect-resources-get-valid-pricing-elements.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-get-valid-pricing-elements.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06b18a9ee82038e0464d364edf592f211c881b9ff831bae21d25d9792a9187ed
products:
  - Revenue Cloud
---

# Pricing Recipe Valid Elements (GET)

Get the list of valid pricing element type API names for a given Pricing Usage Sub Type.

## Resource


```nolang
/connect/core-pricing/revenue/pricing-recipe/valid-elements
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/core-pricing/revenue/pricing-recipe/valid-elements?pricingUsageSubType=RevenueCloud
```

## Available Version

68.0

## HTTP Methods

GET

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`pricingUsageSubType`|String|Pricing usage subtype to retrieve the valid element types for. Must match an entry in the PricingUsageSubType picklist. For example, `RevenueCloud`, `Loyalty`, `LifeSciences`, and `Commercial`.|Required|68.0|

## Response Body for GET

[Pricing Recipe Valid Elements](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-pricing-valid-elements-output.md)

