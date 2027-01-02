---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36a0486852d4e2e5091c9e326105e157f94da02c419c7a0179362295dc5068a4
title: Category By ID (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/resources/connect-resources-get-category-by-id.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-get-category-by-id.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b2b7eeca0cc5e50446c3a82b325e1f3f9c676286465cccfdfcd20ce64e9e994
products:
  - Revenue Cloud
---

# Category By ID (GET)

Retrieve details of individual category records based on a category ID.

**Resource**


```nolang
/connect/pcm/categories/{categoryId}
```

**Resource Example**


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/pcm/categories/{0ZGT100000000qqOAA}
```


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/pcm/categories/{0ZGT100000000qqOAA}?language=spanish
```

**Available Version:** 60.0

**Requires Chatter:** No

**HTTP Methods:** GET

**Request Parameters for GET**

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`correlation​Id`|String|Unique token to track and associate related events or transactions across different components of the application. If unspecified, a Universally Unique Identifier (UUID) is generated.|Optional|60.0|
|`fields`|String[]|For internal use only.|Optional|60.0|
|`language`|String|Custom language that you can specify to get translated data for the fields of an object that's enabled for translation. Specify a Salesforce language name, such as `spanish` or `french`. The value isn't case-sensitive. The API doesn't accept ISO language or locale codes, such as `es` or `fr_CA`, and returns a 400 error with the `EPC_PAPI_CTGY_DETAILS_004` error code. See [Translate Product and Product Category Data](https://help.salesforce.com/s/articleView?id=ind.product_catalog_translate_product2_and_productcategory_data.htm).|Optional|64.0|

**Response Body for GET:** [Categories Output](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-categories-output.md)

