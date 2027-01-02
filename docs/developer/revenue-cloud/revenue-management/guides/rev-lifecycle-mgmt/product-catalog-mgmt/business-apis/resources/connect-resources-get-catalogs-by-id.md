---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6769128d3bbc340ea9a9331c7103d6271c3078cf2283cded89ef8d2f0a35d2f2
title: Catalog By ID (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/resources/connect-resources-get-catalogs-by-id.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-get-catalogs-by-id.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eedfe422fd5225b02e5433ebe2ba28a4d14dbd5075d54ff8b25f9bc8cbfa22b2
products:
  - Revenue Cloud
---

# Catalog By ID (GET)

Retrieve details of catalog records based on a catalog ID.

**Resource**


```nolang
/connect/pcm/catalogs/{catalogId}
```

**Resource Example**


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/pcm/catalogs/{0ZST100000000kUOAQ}
```


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/pcm/catalogs/{0ZST100000000kUOAQ}?language=spanish
```

**Available Version:** 60.0

**Requires Chatter:** No

**HTTP Methods:** GET

**Request Parameters for GET**

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`correlation​Id`|String|Unique token to track and associate related events or transactions across different components of the application. If unspecified, a Universally Unique Identifier (UUID) is generated.|Optional|60.0|
|`fields`|String[]|For internal use only.|Optional|60.0|
|`language`|String|Custom language that you can specify to get translated data for the fields of an object that's enabled for translation. See [Translate Product and Product Category Data](https://help.salesforce.com/s/articleView?id=ind.product_catalog_translate_product2_and_productcategory_data.htm).|Optional|64.0|

**Response Body for GET:** [Catalogs Output](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-catalogs-output.md)

