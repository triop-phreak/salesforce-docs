---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d21e0b6354f94548c5166af5257a917cd7c92055b86888a8d154391aedab6435
title: Product Details (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/resources/connect-resources-get-product-by-id.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-get-product-by-id.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52aa89eab2365f56bec86e5cb26c37d5c508fa5e782e8dd9ced1187673db2d01
products:
  - Revenue Cloud
---

# Product Details (GET)

Retrieve details of individual product records or a bundle based on a product ID.

**Resource**


```nolang
/connect/pcm/products/{productId}
```

**Resource Example**


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/pcm/products/{01tT1000000F0afIAC}
```


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/pcm/products/{01tT1000000F0afIAC}?language=spanish
```


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/pcm/products/{01tT1000000F0afIAC}/catalogSystems=epc
```

**Available Version:** 60.0

**Requires Chatter:** No

**HTTP Methods:** GET

**Note:** You must invoke this API request by using GET method only. If the request is invoked by using POST method, the request is considered as a [Products List](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-get-products.md) API request.

**Request Parameters for GET**

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`catalogSystems`|String[]|Name of the catalog system. Valid values are `epc`—Enterprise Product Catalog or `pcm`—Product Catalog Management. Although this parameter accepts a list, you can pass only one value. If you don’t specify a value, the default behavior is to fetch data from the `pcm` catalog.|Optional|66.0|
|`correlation​Id`|String|Unique token to track and associate related events or transactions across different components of the application. If unspecified, a Universally Unique Identifier (UUID) is generated.|Optional|60.0|
|`fields`|String[]|For internal use only.|Optional|60.0|
|`language`|String|Custom language that you can specify to get translated data for the fields of an object that's enabled for translation. See [Translate Product and Product Category Data](https://help.salesforce.com/s/articleView?id=ind.product_catalog_translate_product2_and_productcategory_data.htm).|Optional|64.0|

**Response Body for GET:** [Products](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-products-output.md)

