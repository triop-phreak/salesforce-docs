---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d78aacd94a34fcc05ee6e7626c2371854719131c601ad3ded7627a69e6538f9
title: Data Row Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/requests/connect-requests-data-row-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-data-row-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f637fe6e5ec26b6727d80a8a7c5c365801226d48cc19a8105d4b98e021f1c0c
products:
  - Revenue Cloud
---

# Data Row Input

Input representation of the details of the input for a data rounding request.

**JSON Example**


```nolang
JSON example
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
|`fieldData​Inputs`|[Field Data Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-field-data-input.md)[]|List of field-level data inputs.|Required|63.0|
|`key`|String|Key that identifies a unique data row.|Required|63.0|

