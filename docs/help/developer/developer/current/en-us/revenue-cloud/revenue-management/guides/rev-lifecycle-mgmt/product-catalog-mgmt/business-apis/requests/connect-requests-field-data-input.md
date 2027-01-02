---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 677685e12ff4db6aac81f44f90eb9bf9c3ac886bc900a54f6d3a8d1529bf23c8
title: Field Data Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/requests/connect-requests-field-data-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-field-data-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1887c1f85e080fe5bc57789a9b3b46607e8e47612ce71ff2b60225169b7c98a8
products:
  - Revenue Cloud
---

# Field Data Input

Input representation of the details of the field data input.

**JSON Example**


```nolang
      "fieldDataInputs": [
        {
          "fieldApiName": "MaxQuantity",
          "originalValue": 0.437584,
          "unitOfMeasureId": "uomId2"
        },
        {
          "fieldApiName": "MinQuantity",
          "originalValue": 7364.58923,
          "unitOfMeasureId": "uomId2"
        }
      ]
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`fieldApi​Name`|String|Unique API name of the field.|Required|63.0|
|`original​Value`|String|Original value of the fields.|Required|63.0|
|`unitOf​MeasureId`|String|ID of the unit of measure record that’s associated to the field.|Required|63.0|

