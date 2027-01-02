---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 31d98f078046b8b251e695fe9925d8774cccf496ce4055b87e26b7f57db6b0c0
title: Product Selling Model Option
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-product-selling-model-option-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-product-selling-model-option-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f8161e584d4c5cd98c81d1210ac9fa65f5d4bf7a1a7930bdc822b485747f556
products:
  - Revenue Cloud
---

# Product Selling Model Option

Output representation of the definition of the product selling model option.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## JSON Example


```nolang
"productSellingModelOptions": [
   {
    "id": "0iOT10000004CMrMAM",
    "isDefault": false,
    "productId": "01tT1000000F0YyIAK",
    "productSellingModel": {
    "id": "0jPT10000004CAfMAM",
    "name": "OneTimePSM",
    "pricingTerm": 1,
    "pricingTermUnit": "Months",
    "sellingModelType": "TermDefined",
    "status": "Active"
  }
}]
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`id`|String|ID of the record.|Small, 60.0|60.0|
|`isDefault`|Boolean|Indicates whether this model option is the default product selling model option (`true`) or not (`false`).|Small, 60.0|60.0|
|`product​Id`|String|ID of the product.|Small, 60.0|60.0|
|`product​Selling​Model`|[Product Selling Model](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-product-selling-model-output.md)|Master-detail field to the product selling model.|Small, 60.0|60.0|

