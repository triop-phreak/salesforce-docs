---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87f995852522de2d3fc6ed9e5499df3a7d99ea2198f8e6cd6112b4b0f3d94fb1
title: Insurance Product Discovery Validation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/business-apis/requests/connect-requests-ins-product-discovery-validation-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-ins-product-discovery-validation-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62cc4cb642e5adcf76b9de5ec7b0845515adfaf03bc3498063452a08ce022564
products:
  - Insurance
---

# Insurance Product Discovery Validation Input

Input representation of the product to validate for discovery setup. Identify the product by ID, product code, or developer name.

## JSON Example


```nolang
{
  "productId": "01txx0000006iPnAAI"
}
```

## Properties

Specify at least one of `productId`, `productCode`, or `productName`. If none is provided, validation fails with error code `SF-INS-DSAV-00038`.

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`productCode`|String|Product code used to look up the insurance product to validate for discovery setup.|Required if `productId` and `productName` aren’t specified|68.0|
|`productId`|String|Product2 ID of the insurance product to validate for discovery setup.|Required if `productCode` and `productName` aren’t specified|68.0|
|`productName`|String|Developer name used to look up the insurance product to validate for discovery setup.|Required if `productId` and `productCode` aren’t specified|68.0|

