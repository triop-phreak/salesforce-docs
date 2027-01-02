---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32e4a4052bb1490ad29817c8a925997f1497f357df03c0c91e5c5039e80e7e0e
title: Product Classification Details (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/resources/connect-resources-product-classification.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-product-classification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 162123a0e919d0764592671223688a2344e750a7686252355dbf01a173476115
products:
  - Revenue Cloud
---

# Product Classification Details (POST)

Retrieve the details for a list of product classification records.

This API fetches metadata, attributes, and attribute categories associated with product classifications across supported catalog systems.

**Resource**


```nolang
/revenue/product-catalog-management/product-classifications/details
```

**Resource Example**


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/revenue/product-catalog-management/product-classifications/details
```

**Available Version:** 66.0

**HTTP Methods:** POST

**Request Body for POST**

**JSON Example**


```nolang
{
  "productClassificationIds": [
    "01txx0000006iFMAAY",
    "01txx0000006iGxAAY"
  ],
  "catalogSystems": [
    "epc"
  ]
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`catalogSystems`|String[]|Name of the catalog system. Valid value is `epc`—Enterprise Product Catalog.|Optional|66.0|
|`product​ClassificationIds`|String[]|List of product classification IDs for which you want to retrieve product details. In the `epc` catalog system, these values are the `Product2` record IDs.|Required|66.0|

**Response Body for POST:** [Product Classification Details Collection](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-product-classification-details-collection-output.md)

