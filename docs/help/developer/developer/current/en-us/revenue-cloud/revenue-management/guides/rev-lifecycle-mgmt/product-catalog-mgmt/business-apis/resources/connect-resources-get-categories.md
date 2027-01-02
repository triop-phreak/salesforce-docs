---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ce1460bf2204e46593d235efdfe0455df1c984ccb66a8968fe7ae0ef8d78a5a
title: Categories List (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/resources/connect-resources-get-categories.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-get-categories.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 014b7be05ce75701ef6ce872725c05f5fa8ca4ba2e07a54ce91e7b9b8e654adf
products:
  - Revenue Cloud
---

# Categories List (GET)

Retrieve the root-level categories of a catalog based on a catalog ID, or subcategories based on a parent category. You can also search, filter, or sort the categories.

**Resource**


```nolang
/connect/pcm/catalogs/{catalogId}/categories
```

**Resource Example**


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/pcm/catalogs/{0ZST100000000kUOAQ}/categories
```


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/pcm/catalogs/{0ZST100000000kUOAQ}/categories?language=spanish
```

**Available Version:** 60.0

**Requires Chatter:** No

**HTTP Methods:** GET

**Request Parameters for GET**

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`correlation​Id`|String|Unique token to track and associate related events or transactions across different components of the application. If unspecified, a Universally Unique Identifier (UUID) is generated.|Optional|60.0|
|`depth`|Integer|Number of levels in the category hierarchy to return. The default value is 1.|Optional|60.0|
|`fields`|String[]|For internal use only.|Optional|60.0|
|`language`|String|Custom language that you can specify to get translated data for the fields of an object that's enabled for translation. See [Translate Product and Product Category Data](https://help.salesforce.com/s/articleView?id=ind.product_catalog_translate_product2_and_productcategory_data.htm).|Optional|64.0|
|`parent​Category​Id`|String|ID of the category to fetch the associated hierarchy of subcategories. If unspecified, then the root-level categories are returned.|Optional|60.0|

**Response Body for GET:** [Categories Output](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-categories-output.md)

