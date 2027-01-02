---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17f16d0e2be7222ca529b508903154fbebf89e4bbd831bfe01833a7511897c53
title: Deep Clone Sales Transaction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/invocable-actions/actions-obj-deep-clone-sales-transaction.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-deep-clone-sales-transaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eded1ddd59f0c61b28f2e24b56dc8e360e2b7f591f93d19a0227280fe8bbc072
products:
  - Revenue Cloud
---

# Deep Clone Sales Transaction

Clone a quote or an order, including full object graph with related objects, selected lines, or selected groups.

This action is available in API version 67.0 and later.

## Supported REST HTTP Methods

**URI:**`/services/data/v68.0/actions/standard/deepCloneSalesTransaction`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:**`Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`options`|Apex-defined|Specifies options to clone a ramp segment within a sales transaction. You can clone only the last ramp segment. Valid values are `recordTypeId`—ID of the record type related to the record to clone. Optional; or `lineScope`—Specifies the scope for cloning a ramp segment. This property determines which line items must be cloned and added to the cloned segment. You can specify these options: `AllLines`—Specifies whether all line items in a ramped group must be cloned, or `RampedLinesOnly`—Specifies whether only the ramped line items must be cloned. A segment identifier is created for the newly cloned line items, ensuring date continuity between the existing and cloned segment.|
|`recordIds`|List\<String>|Required. ID of the record to be cloned. You can specify a single record ID only.|
|`salesTransactionId`|String|Required. ID of the sales transaction related to the record IDs to clone.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`newRecordId`|String|ID of the cloned sales transaction.|

## Example

**POST**

Here’s a sample request for the Deep Clone Sales Transaction action.


```nolang
{
  "inputs": [
    {
      "recordIds": ["0QLxx0000004CBYGA2"],
      "salesTransactionId": "0Q0xx0000004CE0CAM",
      "options": {
        "lineScope": "AllLines"
      }
    }
  ]
}
```

Here’s a sample response for the Deep Clone Sales Transaction action.


```nolang
{
  "actionName": "deepCloneSalesTransaction",
  "errors": null,
  "isSuccess": true,
  "outputValues": {
    "newRecordId": "0Q0SG000000ACxf0AG"
  }
}
```

