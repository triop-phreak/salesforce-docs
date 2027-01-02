---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6a7cc8f3c84f0413f8c97ff4e72a10453f33ad86c7942fa9c62cd665efa7fdb
title: Bulk Unit Of Measure Info
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-bulk-unit-of-measure-info-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-bulk-unit-of-measure-info-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 24cce6230ff6801bed3dafdb0288e0433fa2f59ba8e59f8c0958912138f00d8d
products:
  - Revenue Cloud
---

# Bulk Unit Of Measure Info

Output representation of the details of the unit of measure records along with error details.

## JSON Example


```nolang
{
  "correlationId": "928ea35f-8a2f-4932-9f7e-ec6cdbcabdbe",
  "errorCodeToErrorMap": {
    "UNIT_OF_MEASURE_INFO_INVALID_UOM_IDS": {
      "errorCode": "UOM_INFO_API_003",
      "messageDetail": "Invalid uomId is passed. Please specify a valid uomId.",
      "messageTitle": "Invalid uomId is passed.",
      "recordIds": [
        "sample"
      ],
      "source": "Unit_Of_Measure_Info_Api"
    }
  },
  "status": {
    "errors": [],
    "httpStatusCode": "200",
    "message": " Successfully fetched UnitOfMeasure Info. "
  },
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
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`correlation​Id`|String|Unique token to track and associate related events or transactions across different components of the application. If unspecified, a Universally Unique Identifier (UUID) is generated.|Small, 63.0|63.0|
|`errorCode​ToErrorMap`|Map\<String, [Unit Of Measure Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-unit-of-measure-error-output.md)>|Error codes mapped to their details.|Small, 63.0|63.0|
|`status`|[Unit Of Measure Status](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-unit-of-measure-status.md)[]|Status of the API request.|Small, 63.0|63.0|
|`uomIdToUnit​OfMeasure​Info`|Map\<String, [Unit Of Measure Info](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-unit-of-measure-info-output.md)>|Unit of measure record IDs mapped to their details.|Small, 63.0|63.0|

