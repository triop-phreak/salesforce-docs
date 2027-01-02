---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c440075205dee7f987bd7eb5bc8cda73c56e251737cc4ae43f8ab25280f4b932
title: Accrual Cancellation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/loyalty-actions-cancel-accrual.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-cancel-accrual.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9dd2424cc3007045cbef20cced9edd7e34f68183e2f68a64718031175bb57d10
products:
  - Loyalty Management
---

# Accrual Cancellation

Cancel a specific set of accrual transactions.

This action is available in API version 51.0 and later for users with Loyalty Management license.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/cancelAccrual`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`CancellationReason`|string|Required. The reason for accrual cancellation.|
|`ReversalCategory`|string|The category of accrual cancellation.|
|`TransactionJournalId`|string|Required. ID of the transaction journal.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`CancellationTransactionJournalId`|string|The ID of the cancellation transaction journal generated after the request is successful.|

## Example

**Sample Request**


```nolang
{
   "inputs":[{
      "TransactionJournalId": "0lvxx00004000001AAA",
      "CancellationReason": "Duplicate Accrual"
   }]
}
```

**Sample Response**


```nolang
{
   "errors":null,
   "isSuccess":true,
   "outputValues":{ 
        "CancellationTransactionJournalId":"0lvxx00004000001AAB"
   }
}
```

