---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6964e57ac04b9510db47dcefa81d9596355d38c5271ab79e70308d858c6576d
title: Map Traceable Points for Redemption Transactions Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/actions-obj-process-traceability-records.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/actions-obj-process-traceability-records.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cacdd9f6c7eda3fb287f90a0788d0ce3305735be09003f0c7567c92e01b6c352
products:
  - Loyalty Management
---

# Map Traceable Points for Redemption Transactions Action

Maps Debit type loyalty ledgers to Credit type loyalty ledgers for loyalty ledger traceability records that are pending.

This action is available in API version 66.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/mapTraceablePtForRedemTrxn`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

Either `LoyaltyLedgerTraceabilityId` or `MemberId` is required. If both are provided and the `MemberId` doesn’t belong to the specified `LoyaltyLedgerTraceabilityId`, an error is returned.

|Input|Type|Description|
|-----|----|-----------|
|`loyaltyLedgerTraceabilityId`|string|The ID of the traceable loyalty ledger. Processes all the pending traceable ledgers for the loyalty program member associated with the traceability ID.|
|`loyaltyProgramMemberId`|string|The ID of the loyalty program member for whom you want to trace pending traceable ledgers.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`loyaltyProgramMemberId`|string|The ID of the loyalty program member whose pending traceable ledgers are processed.|
|`numberOfTracesProcessed`|integer|The number of traceable loyalty ledgers processed for a loyalty program member.|

## Example

**POST**

Here's a sample request for the Map Traceable Points for Redemption Transactions action.


```nolang
{
  "inputs": [
    {
      "loyaltyLedgerTraceabilityId": "0ltRM0000008Abc2AE",
      "loyaltyProgramMemberId": "0lMRM0000004Eqv2AE"
    }
  ]
}

```

Here's a sample response for the Map Traceable Points for Redemption Transactions action.


```nolang
{
  "actionName": "mapTraceablePtForRedemTrxn",
  "errors": null,
  "isSuccess": true,
  "outputs": {
    "loyaltyProgramMemberId": "0lMRM0000004Eqv2AE",
    "numberOfTracesProcessed": 5
  }
}

```

