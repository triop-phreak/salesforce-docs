---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fdcd42805562081561bee4535bb90d1879091362be208ef030680d01ff90a0c8
title: Category Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-category-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-category-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 357e5e94a72f283fba2ad181968df53b5b7eb0d22e6733592aff746278791df2
products:
  - Revenue Cloud
---

# Category Output

Output representation of the category definition.

## JSON Example


```nolang
"categories": [
    {
      "catalogId": "0ZS1Q000000XbZAWA0",
      "code": "B2B Category",
      "description": "Products Category",
      "hasSubCategories": true,
      "id": "0ZG1Q000000XbVGWA0",
      "name": "Unified Computing",
      "numberOfProducts": 2,
      "parentCategoryId": "0ZGT100000000qlOAA",
      "sortOrder": 2,
      "subCategories": [],
      "isNavigational: false
    }
  ]
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`catalogId`|String|ID of the catalog that the category is associated with.|Small, 60.0|60.0|
|`code`|String|Unique code of the product category.|Small, 60.0|60.0|
|`description`|String|Description of the category. If data translation is set up and specified in the org, the translated description is available.|Small, 60.0|60.0|
|`hasSub​Categories`|Boolean|Indicates whether the subcategories are available (true) or not (false).|Small, 60.0|60.0|
|`id`|String|ID of the category.|Small, 60.0|60.0|
|`isNavigational`|Boolean|Indicates whether the category node is navigational (`true`) or not (`false`).|Small, 62.0|62.0|
|`name`|String|Name of the category. If data translation is set up and specified in the org, the translated name is available.|Small, 60.0|60.0|
|`numberOf​Products`|Integer|Number of products associated with the category.|Small, 60.0|60.0|
|`parent​CategoryId`|String|ID of the parent category.|Small, 60.0|60.0|
|`sort​Order`|Integer|Display order of the product category relative to the siblings with the same parent category.|Small, 60.0|60.0|
|`sub​Categories`|[Category Output](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-category-output.md)[]|List of subcategories, if available. This property is returned with the [Categories List (GET) API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_get_categories.htm) response.|Small, 60.0|60.0|

