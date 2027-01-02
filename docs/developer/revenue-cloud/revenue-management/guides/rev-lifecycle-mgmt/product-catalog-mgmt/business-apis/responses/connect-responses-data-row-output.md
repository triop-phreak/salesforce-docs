---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 422c7fbefec9411c275ff27b42c42b1ce58b4fb3b43f4e3f9f92a3228e395705
title: Data Row
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-data-row-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-data-row-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 504f56c62f29da8e82a8659120aa40013d0dd84735220e3487b6eb86cb54b787
products:
  - Revenue Cloud
---

# Data Row

Output representation of the details of a data row.

## JSON Example


```nolang
{
  "keyToUomDataRowOutput": {
    "PRC1": {
      "key": "PRC1",
      "fieldApiNameToFieldDataOutput": {
        "MaxQuantity": {
          "fieldApiName": "MaxQuantity",
          "originalValue": 1234.5678,
          "isRoundingApplicable": true,
          "roundedValue": 1234.56,
          "unitOfMeasureId": "uomId1",
          "errorCodeToErrorMap" : []
        },
        "MinQuantity": {
          "fieldApiName": "MinQuantity",
          "originalValue": 643.1,
          "isRoundingApplicable": true,
          "roundedValue": 643.1,
          "unitOfMeasureId": "uomId1"
        }
      },
      "errorCodeToErrorMap" : []
    },
    "PRC2": {
      "key": "PRC2",
      "fieldApiNameToFieldDataOutput": {
        "MaxQuantity": {
          "fieldApiName": "MaxQuantity",
          "originalValue": 1234.5678,
          "isRoundingApplicable": true,
          "roundedValue": 1234.56,
          "unitOfMeasureId": "uomId1"
        },
        "MinQuantity": {
          "fieldApiName": "MinQuantity",
          "originalValue": 987.4628,
          "isRoundingApplicable": true,
          "errorCodeToErrorMap": {
            "message": "arithrmetic operation"
          },
          "unitOfMeasureId": "uomId1"
        }
      },
      "errorCodeToErrorMap": []
    },
    "PRC3": {
      "key": "PRC3",
      "fieldApiNameToFieldDataOutput": {
        "MaxQuantity": {
          "fieldApiName": "MaxQuantity",
          "originalValue": 1234.5678,
          "isRoundingApplicable": false,
          "unitOfMeasureId": "uomId2"
        },
        "MinQuantity": {
          "fieldApiName": "MinQuantity",
          "originalValue": 987.4628,
          "isRoundingApplicable": false,
          "unitOfMeasureId": "uomId2"
        }
      },
      "errorCodeToErrorMap": []
    }
  }
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorCode​ToErrorMap`|Map\<String, [Unit Of Measure Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-unit-of-measure-error-output.md)>|Map of error codes to their details.|Small, 63.0|63.0|
|`fieldApi​NameToField​DataOutput`|Map\<String, [Field Data](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-field-data-output.md)>|Map of field API name to associated field data.|Small, 63.0|63.0|
|`key`|String|Unique key of the data row.|Small, 63.0|63.0|

