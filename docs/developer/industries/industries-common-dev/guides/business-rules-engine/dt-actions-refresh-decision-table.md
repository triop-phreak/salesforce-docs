---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 435aa5a487245e8b1a2b87ca47a297e92a12985130103f631ded55cbbe18598c
title: Decision Table Refresh Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/dt-actions-refresh-decision-table.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/dt-actions-refresh-decision-table.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0bc441c42df7636e5bc6afa30c70d7bbee27fa3414a3e5bf47cc7c43c9905549
products:
  - Industry Solutions
---

# Decision Table Refresh Action

Refresh business rules for an active decision table.

For more information about refreshing an active decision table, see [Refresh Decision Tables in Flows](https://help.salesforce.com/articleView?id=task_refresh_decision_table_flow.htm) in Salesforce Help. This object is available in API version 51.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/refreshDecisionTable`

Where `XX.X` is the latest API version.

**Formats:** JSON

**HTTP Methods:** GET, POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

| Input                         | Type    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ----------------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `decisionTable​ApiName`       | string  | Required. API name of an active decision table that you want to refresh.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `isDecisionTable​Incremental` | boolean | Specifies whether to trigger an incremental refresh (`true`) or not (`false`). If set to true, this field triggers an update only on changes made to the recent sObject data instead of performing a full refresh. <br>The default value is `false`.<br>This feature requires a full refresh to be performed initially. After a full refresh is done, you can proceed with incremental refreshes. However, if the changes exceed 2,000 records, the incremental refresh fails. In such cases, a full refresh is necessary to update the Decision Table with the latest sObject data.<br>An incremental refresh updates `LastIncrementalSyncDate` only. A full refresh updates `LastRefreshedDate` and `LastSyncDate`. |

## Outputs

| Output         | Type   | Description                                                                                        |
| -------------- | ------ | -------------------------------------------------------------------------------------------------- |
| `errorMessage` | string | Error message to indicate why the request wasn't successful.                                       |
| `status`       | string | Indicates whether the decision table is queued for refresh. Valid values are `Queued` or `Failed`. |

## Usage

**Sample Request**



```nolang
{
  "inputs": [
    {
      "decisionTableApiName": "Points_to_Redeem_Based_on_Product_and_Order_Channel",
      "isDecisionTableIncremental": true
    }
  ]
}
```

**Sample Response**



```nolang

{
   "status":"Queued",//Queued or Failed
   "errorMessage":"" //in case any failure
}

```
