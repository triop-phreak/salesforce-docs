---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fcf896b340193a4bd19a5bb0e879bd69b9865e46144afe63f34403a64e6edc20
title: Product Variants (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/resources/connect-resources-product-variants.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-product-variants.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 350e44d7e977fd2dd0eb16fcc141a05353bfa7ba7d7a40c92819c9cffbb50305
products:
  - Revenue Cloud
---

# Product Variants (POST)

Retrieve the variation product associated with one or more parent variant products.

A parent variant product is a non-purchasable product that groups related variations. Use this API to retrieve the mapping between parent variant product IDs and their associated variation product IDs.

**Resource**


```nolang
/connect/pcm/products/variants
```

**Resource Example**


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/pcm/products/variants
```

**Available Version:** 67.0

**Requires Chatter:** No

**HTTP Methods:** POST

**Note:** POST methods typically create an item, but for this resource POST is used to retrieve information.

**Request Body for POST**

**JSON Example**


```nolang
{
  "correlationId": "9b6bc520-3c82-4d6c-a458-47590370681a",
  "parentVariantsIds": [
    "01tT1000000F0afIAC",
    "01tT1000000F0agIAC"
  ]
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`correlation​Id`|String|Unique ID to track and associate related events or transactions. If unspecified, a Universally Unique Identifier (UUID) is generated.|Optional|67.0|
|`parent​Variants​Ids`|String[]|List of product IDs for parent variant products whose variations you want to retrieve. If any product ID is blank, invalid, or not found, the API skips that ID and processes the remaining valid IDs. The skipped IDs appear in the `inValidProductIds` response property. If a product ID is valid but isn't a parent variant product, the API includes it in the `nonVariantParentIds` response property.|Required|67.0|

**Response Body for POST:** [Product Variants](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-product-variants-output.md)

