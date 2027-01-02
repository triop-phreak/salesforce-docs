---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15b9785828a0be3735c2d1cca2cbc1007d4d4520c8d46d68960089ae2a7853a5
title: Product Selling Model Option
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/business-apis/responses/connect-responses-product-discovery-product-selling-model-option-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-product-discovery-product-selling-model-option-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c87fb68f0fb9f2b44474ee0f1edc08ff66df707c405a52623ec323dc274fccfa
products:
  - Revenue Cloud
---

# Product Selling Model Option

Output representation of the product selling model option component.

## JSON Example


```nolang
{
  "productSellingModelOptions": [
    {
      "id": "0iOSG000000J64x2AC",
      "isDefault": true,
      "productId": "01tSG00000BiywkYAB",
      "productSellingModel": {
        "doesAutoRenewByDefault": false,
        "id": "0jPSG000000Avcv2AC",
        "name": "One Time",
        "sellingModelType": "OneTime",
        "status": "Active"
      },
      "productSellingModelId": "0jPSG000000Avcv2AC"
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`id`|String|ID of the product selling model option.|Small, 67.0|67.0|
|`isDefault`|Boolean|Indicates whether this product selling model option is default (`true`) or not (`false`).|Small, 67.0|67.0|
|`productId`|String|ID of the product.|Small, 67.0|67.0|
|`productSellingModel`|[Product Selling Model](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-product-discovery-product-selling-model-output.md)[]|Details of the product selling model.|Small, 67.0|67.0|
|`productSellingModelId`|String|ID of the product selling model.|Small, 67.0|67.0|
|`prorationPolicy`|[Proration Policy](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-proration-policy-output.md)[]|Details of the proration policy.|Small, 67.0|67.0|

