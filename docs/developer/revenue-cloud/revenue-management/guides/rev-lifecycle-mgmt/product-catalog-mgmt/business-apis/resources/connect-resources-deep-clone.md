---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec6214a7a473d773b3bd9802fd5d1a1bfe4dc71c63f589eff226fc60535be383
title: Deep Clone (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/resources/connect-resources-deep-clone.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-deep-clone.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 492df3205dd1162f7050f80c78df36a46aed55cb727e88143830b180862f460e
products:
  - Revenue Cloud
---

# Deep Clone (POST)

Copy related records of an object along with the main product record.

**Resource**


```nolang
/connect/pcm/deep-clone
```

**Resource Example**


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/pcm/deep-clone
```

**Available Version:** 63.0

**HTTP Methods:** POST

**Request Body for POST**

**JSON Example**


```nolang
{
  "mainRecordId": "01tSG0000028kcSYAQ",
  "mainObjectApiName": "Product2",
  "mainRecordFieldValues": {
    "Name": "New Cloud Storage"
  }
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`mainObject​ApiName`|String|API name of the object. The supported object is Product2.|Required|63.0|
|`mainRecord​Field​Values`|Map\<String, String>|Mapping of the API name of the field to its value. The values passed through this map are set for the created record. You can pass the Name field only through this map.|Optional|63.0|
|`mainRecord​Id`|String|ID of the record.|Required|63.0|

**Response Body for POST:** [Deep Clone Response](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-deep-clone-response.md)

