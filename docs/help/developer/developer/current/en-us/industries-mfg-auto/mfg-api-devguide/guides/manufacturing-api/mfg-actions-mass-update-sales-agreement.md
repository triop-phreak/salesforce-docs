---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c804bddc1cccfe99e3e5b99f68351ea6669dedac8eae8835d5344929258ab3a4
title: Mass Update Sales Agreement Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/mfg-actions-mass-update-sales-agreement.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-actions-mass-update-sales-agreement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e0a9d6f0ed3f71af19b7ab9c7f31220c27ccefc97a3b72d31dabcad7a75226f
products:
  - Manufacturing
---

# Mass Update Sales Agreement Action

Now you can make mass updates to sales agreement fields for different products and periods with a single action.

**note:** These actions update the sales agreement based data in your Salesforce org. You must perform a database rollback to undo these actions.

This object is available in API version 48.0 and later for users with Manufacturing Cloud license.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/massUpdateSalesAgreement`

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`entityId`|string|The ID of the sales agreement to mass update.|
|`fieldToUpdate`|string|The developer name of a sales agreement product schedule field. For example, `SalesPrice`.|
|`periods`|anyType|List of sales agreement product schedules in the `yyyy-MM-dd` date format. For example, `2020-01-01,2020-02-01`.|
|`products`|anyType|Comma separated list of sales agreement product IDs.|
|`operation`|string|Operation for mass update. <br/>Valid values are:<br/><ul><li>`Increase By`</li><li>`Decrease By`</li><li>`Replace With`</li></ul>|
|`numericvalue`|double|Numeric value to use in the operation for mass update. Can be any number up to 15 digits.|
|`numericValueType`|string|Type of operation for mass update. <br/>Valid values are:<br/><ul><li>`percentage`</li><li>`absolute`</li></ul>|

## Usage

**Sample Request**

The following example shows how to mass update sales agreement fields:


```nolang
{
  "inputs": [
    {
      "entityId": "0YALT000000H9rh4AC",
      "products": [
        "0YBLT0000000Mq94AE"
      ],
      "periods": [
        "ALL"
      ],
      "fieldToUpdate": "SalesPrice",
      "operation": "Increase By",
      "numericValue": "15",
      "numericValueType": "absolute"
    }
  ]
}
```

