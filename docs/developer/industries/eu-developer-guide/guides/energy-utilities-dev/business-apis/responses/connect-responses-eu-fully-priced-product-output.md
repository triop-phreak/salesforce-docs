---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a89c1a68b4fa03bfcde73be153189e509ff4f20f07b0a73d08207ab2482946dc
title: Fully Priced Product Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/business-apis/responses/connect-responses-eu-fully-priced-product-output.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/connect-responses-eu-fully-priced-product-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8f79632ec6d50202ea85db53b7ca7acfc45b77d0f82fce48ce0b73ae3dac7d4
products:
  - Energy and Utilities
---

# Fully Priced Product Response

Review whether product pricing succeeded and inspect returned fully priced product details and errors.

## JSON Example


```nolang

{
  "isSuccessful": true,
  "fullyPricedProducts": {
    "productId": "01txx0000000AbcAAE",
    "productName": "Green Saver Plan",
    "netUnitPrice": 89.5
  },
  "errors": []
}
            
```

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`errors`|Object[]|List of errors returned when pricing details can't be generated.|Optional|67.0|
|`fullyPricedProducts`|Object|Fully priced product details returned for the requested product context.|Optional|67.0|
|`isSuccessful`|Boolean|Indicates whether the request was processed successfully.|Optional|67.0|

