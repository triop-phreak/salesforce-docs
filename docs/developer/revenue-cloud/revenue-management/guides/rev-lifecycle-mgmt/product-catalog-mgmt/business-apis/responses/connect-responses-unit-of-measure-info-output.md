---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fbf4868f07d589fe30c3719e41779e6ccd6942dc3ca34cdaf9da91b16aa74256
title: Unit of Measure Info
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-unit-of-measure-info-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-unit-of-measure-info-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d441eaef38cbf2d00287b3d5ec6fd166965db910fba0d555d58a29bbada28389
products:
  - Revenue Cloud
---

# Unit of Measure Info

Output representation of the details of a unit of measure record.

## JSON Example


```nolang
  "uomIdToUnitOfMeasureInfo": {
    "0hEU200000003M5MAI": {
      "id": "0hEU200000003M5MAI",
      "name": "Pounds",
      "roundingMethod": "Nearest",
      "scale": 1,
      "unitCode": "Pounds"
    },
    "0hEU200000003KTMAY": {
      "id": "0hEU200000003KTMAY",
      "name": "Grams",
      "roundingMethod": "Down",
      "scale": 5,
      "unitCode": "Grams"
    }
  }
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`id`|String|ID of the unit of measure record.|Small, 63.0|63.0|
|`name`|String|Name of the unit of measure record.|Small, 63.0|63.0|
|`roundingMethod`|String|Data rounding method of the unit of measure record.|Small, 63.0|63.0|
|`scale`|Integer|Scale of the unit of measure record.|Small, 63.0|63.0|
|`unitCode`|String|Code of the unit of measure record.|Small, 63.0|63.0|

