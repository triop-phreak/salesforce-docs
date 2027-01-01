---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bab83b702942fa84e4e6e9da3f924b3e49910c9a069d20bf4c8977df4507985b
title: Process Program Rebate Type Products
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/actions-obj-process-program-rebatetype-products.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/actions-obj-process-program-rebatetype-products.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a29b9575aeeda4254794fb5e5f409a6cee3b7feec2bd36e11325c4e47c637dd
products:
  - Sales Cloud
---

# Process Program Rebate Type Products

Insert or delete the records in the Program Rebate Type Product object. The inserted products participate as inclusion or exclusion as defined in the Product Filter Type option on Program Rebate Type.

For more information about how the processProgramRebateTypeProducts action inserts or deletes records, see [Create Payout Calculation Flows with Flow Actions](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_flow_actions.htm&type=5) in Salesforce Help.

This object is available in API version 53.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/processProgramRebateTypeProducts`

Where `XX.X` is the latest API version.

**Formats:** JSON

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`operationType`|string|Required. The type of operation to be performed on the program rebate type product records.<br/>Possible values are:<br/><ul><li>`Delete`—Deletes all program rebate type products for the specified program rebate type ID.</li><li>`Insert`—Inserts all products as program rebate type products, preserves the existing ones.</li></ul>|
|`productListViewId`|string|The ID of the product list view containing the products to be added to the inclusion or exclusion list of this program rebate type.<br/>Note: This field isn’t used when the type of operation is `Delete`.|
|`programRebateTypeId`|string|Required. The ID of the program rebate type for which the records are being processed.|

## Usage

**JSON Sample Request**

```nolang
{
   "inputs":[{
      "operationType" : "insert",
      "productListViewId": "00BHr00000Q6zqNMAR",
      "programRebateTypeId": "0hvHr000000HDQQIA4"
   }]
}
```

