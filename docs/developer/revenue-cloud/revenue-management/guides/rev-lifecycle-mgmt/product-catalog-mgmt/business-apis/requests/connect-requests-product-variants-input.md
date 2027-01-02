---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b8e42cda52c0f6fc1d2abb55c176cecc4e14b269f343293eee7d3b64d18e830
title: Product Variants Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/requests/connect-requests-product-variants-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-product-variants-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e59ffc960d8a4a3c4189096d6be85958ea06daa24a31016f8ca58d4895aa0f3
products:
  - Revenue Cloud
---

# Product Variants Input

Input representation of the request to retrieve the variation products associated with parent variant products.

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

