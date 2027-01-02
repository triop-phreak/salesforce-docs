---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 682595fd71484c8a0cf7ecfb9aa4703f026b65035384058644e14193588c93a2
title: Data Rounding
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-data-rounding-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-data-rounding-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05017ce15c4d6ecdb022c3037522e85a6ef1f5e384052e3a995587990f8abcee
products:
  - Revenue Cloud
---

# Data Rounding

Output representation of the data rounding response.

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
|`correlationId`|String|Unique token to track and associate related events or transactions across different components of the application. If unspecified, a Universally Unique Identifier (UUID) is generated.|Small, 63.0|63.0|
|`errorCode​ToErrorMap`|Map\<String, [Unit Of Measure Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-unit-of-measure-error-output.md)>|Error codes mapped to their details.|Small, 63.0|63.0|
|`keyToData​RowOutput`|Map\<String, [Data Row](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-data-row-output.md)>|Data row key mapped to the associated data row.|Small, 63.0|63.0|
|`status`|[Unit Of Measure Status](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-unit-of-measure-status.md)[]|Status of the API request.|Small, 63.0|63.0|

