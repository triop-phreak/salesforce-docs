---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1aef4b16278aec4dbc468adab083539e46382492ae174af8ffb14faa090151e5
title: Redemption Cancellation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/loyalty-actions-cancel-redemption.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-cancel-redemption.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55958ee40707677a069b28948aeff82549b11ff47f66a916c788959ad936a233
products:
  - Loyalty Management
---

# Redemption Cancellation

Revert a specific set of redemption transactions.

This action is available in API version 51.0 and later for users with Loyalty Management license.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/cancelRedemption`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`CancellationReason`|string|Required. The reason for cancellation of redemption transaction.|
|`ExpiryDate`|date|The date of expiration.|
|`ReversalCategory`|string|The category of reversal.|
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
      "TransactionJournalId":"0lvxx00004000001AAA",
      "CancellationReason":"Order Returned by Member",
      "ExpiryDate":"2020-04-15"
   }]
}
```

**Sample Response**


```nolang
{
   "errors":null,
   "isSuccess":true,
   "outputValues":{ 
        "CancellationTransactionJournalId":"0lvxx00004000001AAB"}
   }
}
```

