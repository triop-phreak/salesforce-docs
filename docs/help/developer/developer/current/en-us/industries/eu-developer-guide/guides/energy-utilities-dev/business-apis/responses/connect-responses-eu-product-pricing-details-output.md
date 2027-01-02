---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4b67f439dda2aa1e4edb1f3fc79e1830da74e908750a70a0d2853e1e85cd776
title: Product Pricing Details Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/business-apis/responses/connect-responses-eu-product-pricing-details-output.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/connect-responses-eu-product-pricing-details-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb23e080f215dcfbe0e8fb24cecf2dabe6b05ac4443ac15c81c94658e9d09832
products:
  - Energy and Utilities
---

# Product Pricing Details Response

Review the detailed pricing response, including product pricing details, success status, and any returned errors.

## JSON Example


```nolang

{
  "success": true,
  "productPricingDetails": {
    "productId": "01txx0000000AbcAAE",
    "productName": "Green Saver Plan",
    "netUnitPrice": 96.75
  },
  "errors": []
}
            
```

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`errors`|Object[]|List of errors returned when pricing details could not be generated.|Optional|68.0|
|`productPricingDetails`|Object|Detailed pricing information for the requested product.|Optional|68.0|
|`success`|Boolean|Indicates whether pricing details were returned successfully.|Optional|68.0|

