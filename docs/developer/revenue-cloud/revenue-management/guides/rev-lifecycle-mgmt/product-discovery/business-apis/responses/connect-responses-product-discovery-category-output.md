---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a954b3ef284f76d417c111fa509bae44e866f578d4513a0944118e7b810e9e0
title: Category Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/business-apis/responses/connect-responses-product-discovery-category-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-product-discovery-category-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22b67666e6313316c56ba9a805baa4804d730b7692248d092745a5fcf017f84b
products:
  - Revenue Cloud
---

# Category Details

Output representation of the details of a category.

## JSON Example


```nolang
{
  "categories": [
    {
      "catalogId": "0ZSSG000001875O4AQ",
      "childCategories": [],
      "customFields": {},
      "eligiblePromotions": [],
      "id": "0ZGSG000001DJtv4AG",
      "name": "Accessories",
      "qualificationContext": {
        "isQualified": true
      }
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`catalogId`|String|ID of the catalog the requested category belong to.|Small, 67.0|67.0|
|`customFields`|Map\<String, Object>|Details of the custom fields associated with a catalog.|Small, 67.0|67.0|
|`description`|String|Description of the category.|Small, 67.0|67.0|
|`eligiblePromotions`|[Promotion Output](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-promotion-output.md)[]|List of eligible promotions for the product.|Small, 67.0|67.0|
|`hasSubCategories`|Boolean|Indicates whether the subcategories are available (`true`) or not (`false`).|Small, 67.0|67.0|
|`id`|String|ID of the category.|Small, 67.0|67.0|
|`isNavigational`|Boolean|Indicates whether the category node is navigational (`true`) or not (`false`).|Small, 67.0|67.0|
|`name`|String|Name of the category.|Small, 67.0|67.0|
|`parentCategoryId`|String|ID of the parent category.|Small, 67.0|67.0|
|`qualificationContext`|[Qualification Context Output](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-qualification-context-output.md)[]|Context details of a user, which are used for qualification rules.|Small, 67.0|67.0|
|`sortOrder`|Integer|Display order of the product category relative to the siblings with the same parent category.|Small, 67.0|67.0|

