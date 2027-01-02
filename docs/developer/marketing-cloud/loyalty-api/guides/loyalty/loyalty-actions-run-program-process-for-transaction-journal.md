---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6dc868ee52d1092af63f8881ae6903ea9f2289895600ec35636d55c61e44c853
title: Run Program Process for Transaction Journal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/loyalty-actions-run-program-process-for-transaction-journal.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-run-program-process-for-transaction-journal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 103a65b5f2465ff92639d9c855cf7c2d0c8df7543f2f29e544dc032d285e3c98
products:
  - Loyalty Management
---

# Run Program Process for Transaction Journal

Run active loyalty program processes for pending Accrual or Redemption type transaction journals.

The action assesses transaction journals and runs the program processes whose selected journal type matches the transaction’s journal type. If program processes have a journal subtype selected, then processes only run for a transaction journal when the transaction journal's journal subtype matches that processes' journal subtype.

For more information about this action, see [Run Program Process For Transaction Journal](https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup_processing_batch.htm&type=5) in Salesforce Help.

This action is available in API version 54.0 and later for users in org's where either B2C - Loyalty, B2C - Loyalty Plus, Loyalty Management - Growth, or Loyalty Management - Advanced license are enabled.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/runProgramProcessForTransactionJournal`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`transactionJournalId`|ID|Required. ID of the transaction journal for which program processes must be run. The status of the Transaction Journal must be Pending, and the journal type must be specified for it.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`status`|Boolean|Indicates the status of the request. `True` indicates the program process was successfully run for the transaction journal.|

## Example

**Sample Request**


```nolang
{
   "inputs": [
      {
         "transactionJournalId":"0lMxx0000A000001EAA"
      }
   ]
}
```

**Sample Response**


```nolang
[ {
   "actionName" : "runProgramProcessForTransactionJournal",
   "errors" : null,
   "isSuccess" : true,
   "outputValues":{ 
      "status":"true"
   }
} ]
```

