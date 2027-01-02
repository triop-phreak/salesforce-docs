---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4995a522c59b845d7cc4f54e75f617c35ddc2b5bb667a1c677d07e442a309a1
title: Category List Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/business-apis/requests/connect-requests-category-list-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-category-list-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ecc66cd03440b6f1b82d2d0e3755a5272c87c18532a0e8ab8b30161c64ed5666
products:
  - Revenue Cloud
---

# Category List Input

Input representation of the request to get a list of categories.

## JSON Example


```nolang
{
  "correlationId": "9cbb9650-48c5-11ed-96d1-0afcf185843b",
  "catalogId": "0ZSxx000000009hGAA",
  "userContext": {
      "accountId": "001xx0000000001AAA",
      "contactId": "003xx00000000D7AAI"
    }
}
```

This example shows a sample request to get a list of categories with eligible promotions.


```nolang
{
  "correlationId": "9cbb9650-48c5-11ed-96d1-0afcf185843b",
  "catalogId": "0ZSxx000000009hGAA",
  "userContext": {
    "accountId": "001xx0000000001AAA",
    "contactId": "003xx00000000D7AAI"
  },
  "usePromotions": true
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additional​ContextData`|[Context Data Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-context-data-input.md)[]|Additional nodes that are added to the custom or default context definition. The maximum number of supported nodes is 10.|Optional|60.0|
|`catalog​Id`|String|ID of the catalog.|Required|60.0|
|`context​Definition`|String|API name of the custom context definition that’s sent for context creation. If this property isn’t specified, then the default context definition is used.|Optional|60.0|
|`context​Mapping`|String|Default context mapping of the context definition. If a context mapping is specified, then the API checks whether the mapping belongs to the specified context definition to process the details for hydration.|Optional|60.0|
|`correlation​Id`|String|Unique identifier value that’s attached to the requests and messages, and accepts references to a particular transaction or event chain.|Optional|60.0|
|`customFields`|String[]|List of additional custom fields to include in the response.|Optional|60.0|
|`depth`|Integer|Specifies the levels of subcategories to retrieve beneath the parent category. This parameter only applies when `parentCategoryId` is provided.|Optional|61.0|
|`enableQualification`|Boolean|Indicates whether to enable qualification rules for the products (`true`) or not (`false`). The default value is `true`.|Optional|60.0|
|`filter`|[Filter Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-filter-input.md)|Filters records based on supported criteria. The supported property is `isQualified`.|Optional|62.0|
|`parent​CategoryId`|String|ID of the parent category whose subcategories you want to retrieve. If not specified, only root-level categories from the catalog are returned.|Optional|61.0|
|`qualification​Procedure`|String|API name of the custom qualification procedure that’s used for the product qualification process. If this property isn’t specified, then the default qualification procedure is executed.|Optional|60.0|
|`usePromotions`|Boolean|Indicates whether to fetch eligible promotions from Global Promotion Management (GPM) for the requested category and its products (`true`) or not (`false`). If Promotion feature is enabled in the org and this property isn't specified, then the default value is `true`. If the Promotion feature isn't enabled, the default value is `false`.|Optional|66.0|
|`user​Context`|[User Context Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-user-context-input.md)|User context details. For example, account ID or contact ID.|Optional|60.0|

The supported operators are:

-   `eq`
-   `in`
-   `contains`—This value isn't applicable if the **Use Indexed Data For Product Listing and Search** toggle from the Product Discovery Settings page from Setup is enabled.

