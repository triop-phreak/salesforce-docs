---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f75ceadc597e49b801eb967b61d834a1b26d8e9d05e61407698bfb358754418
title: Data Rounding Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/requests/connect-requests-data-rounding-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-data-rounding-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd21bf7c6d84353679a3a87f1fb38258cb2042d492c900bdbd9964328d12c12b
products:
  - Revenue Cloud
---

# Data Rounding Input

Input representation of the details of the data rounding input.

**JSON Example**


```nolang
{
  "dataRowInputs": [
    {
      "key": "PRC1",
      "fieldDataInputs": [
        {
          "fieldApiName": "MaxQuantity",
          "originalValue": 1234.5678,
          "unitOfMeasureId": "0hExx0000000001EAA"
        },
        {
          "fieldApiName": "MinQuantity",
          "originalValue": "987462848934739347.32232590183756545",
          "unitOfMeasureId": "0hExx000000001dEAA"
        }
      ]
    },
    {
      "key": "PRC2",
      "fieldDataInputs": [
        {
          "fieldApiName": "MaxQuantity",
          "originalValue": 1234.5678,
          "unitOfMeasureId": "uomId1"
        },
        {
          "fieldApiName": "MinQuantity",
          "originalValue": 987.4628,
          "unitOfMeasureId": "Kgs Id"
        }
      ]
    },
    {
      "key": "PRC3",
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
    }
  ]
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`correlation​Id`|String|Unique token to track and associate related events or transactions across different components of the application. If unspecified, a Universally Unique Identifier (UUID) is generated.|Optional|63.0|
|`dataRow​Inputs`|[Data Row Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-data-row-input.md)[]|List of row inputs for rounding the data.|Required|63.0|

