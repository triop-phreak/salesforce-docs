---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e2eb92865601c411e665c4cabf3e9136992ef2549045fbb5e631f1047c897d8
title: Unit of Measure Rounded Data (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/resources/connect-resources-unit-of-measure-rounded-data.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-unit-of-measure-rounded-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db9cef5f312c0a37b8d7f8d4d4450da4e067d8b84e1b6725bc417e8e87dafa64
products:
  - Revenue Cloud
---

# Unit of Measure Rounded Data (POST)

Round off and scale decimal data for a specific set of fields.

**Resource**


```nolang
/connect/pcm/unit-of-measure/rounded-data
```

**Resource Example**


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/pcm/unit-of-measure/rounded-data
```

**Available Version:** 63.0

**HTTP Methods:** POST

**Request Body for POST**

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
|`dataRow​Inputs`|[Data Row Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-data-row-input.md)[]|List of row inputs for rounding the data.|Required|63.0|

**Response Body for POST:** [Data Rounding](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-data-rounding-output.md)

