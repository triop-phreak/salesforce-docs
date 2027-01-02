---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e74e983c49de54eaa98bb145ad74b4e158169115a7502e265c50ef695d34c50
title: Deep Clone Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/requests/connect-requests-deep-clone-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-deep-clone-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a2565b5479bf1dddd496fc3a0d53e328bc8f232cf3ba57aab2d412c63028c0f
products:
  - Revenue Cloud
---

# Deep Clone Input

Input representation of the details of the object and associated record to be cloned.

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

