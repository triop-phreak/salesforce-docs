---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a6cfbfa84f8b6ce5516b81101bc7a47bc85143f52cdc8b555df0ae46b3b6e2d
title: Product Variants
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-product-variants-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-product-variants-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e10c7ee8734710dd92fd7e129fb00242e0bf2d86edbe377352844236fe3b6a45
products:
  - Revenue Cloud
---

# Product Variants

Output representation of the variation products associated with the specified parent variant products.

## JSON Example


```nolang
{
  "correlationId": "9b6bc520-3c82-4d6c-a458-47590370681a",
  "count": 2,
  "details": {
    "01tT1000000F0afIAC": [
      "01tT1000000F0ahIAC",
      "01tT1000000F0aiIAC"
    ],
    "01tT1000000F0agIAC": [
      "01tT1000000F0ajIAC"
    ]
  },
  "inValidProductIds": [],
  "nonVariantParentIds": [],
  "status": {
    "code": "200",
    "errors": [],
    "message": "Successfully fetched the product variants."
  }
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`correlation​Id`|String|Unique ID to track and associate related events or transactions.|Small, 67.0|67.0|
|`count`|Integer|Number of parent variant products in the response that have at least one associated variation.|Small, 67.0|67.0|
|`details`|Map\<String, String[]>|Specifies a map where each key is a parent variant product ID and the value is a list of its associated variation product IDs. Only parent variants that have at least one variation are included in this map.|Small, 67.0|67.0|
|`inValid​Product​Ids`|String[]|List of product IDs from the request that are blank, invalid, or not found in the org. The API excludes these IDs from processing but doesn’t fail the request.|Small, 67.0|67.0|
|`non​Variant​Parent​Ids`|String[]|List of product IDs from the request that are valid products but don’t have the `VariationParent` product class. For example, simple products or bundle products passed in the request appear in this list.|Small, 67.0|67.0|
|`status`|[Status](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-status.md)|Status of the request.|Small, 67.0|67.0|

