---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0556b65fe6976bef0e7c9a44d95d5019a32bf7542732fb0761de6d00562a61ff
title: Transfer Points
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/loyalty-actions-transfer-points.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-transfer-points.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 530445f9416aef8e74c9f4523356147aa1fbc7dd417aedc5993e61bd8c70c1d9
products:
  - Loyalty Management
---

# Transfer Points

Transfers points from a source loyalty program member to a target loyalty program member, or to a group that the member is a part of.

This action is available in API version 64.0 and later for users with Loyalty Management license.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/transferPoints`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`programName`|String|Required. The name of the loyalty program that the source and target members are a part of.|
|`programCurrencyName`|ID|The name of the non-qualifying currency for which points are transferred.|
|`transferPoints`|Integer|The number of points that are transferred.|
|`sourceProgramMembershipNumber`|Integer|The membership number of the loyalty program member from whom the points are transferred. Either the membership number or the member ID is mandatory.|
|`sourceProgramMemberId`|ID|The ID of the loyalty program member from whom the points are transferred. Either the membership number or the member ID is mandatory.|
|`targetProgramMembershipNumber`|Integer|The membership number of the loyalty program member to whom the points are transferred. Either the membership number or the member ID is mandatory.|
|`targetProgramMemberId`|ID|The ID of the loyalty program member to whom the points are transferred. Either the membership number or the member ID is mandatory.|
|`additionalInformation`|ID|The additional information about the transfer of points.|

## Outputs

|Input|Type|Description|
|-----|----|-----------|
|`programName`|String|Required. The name of the loyalty program that the source and target members are a part of.|
|`programCurrencyName`|ID|The name of the non-qualifying currency for which points are transferred.|
|`pointsTransferred`|Integer|The number of points that are transferred.|
|`sourceProgramMemberId`|ID|The ID of the loyalty program member from whom the points are transferred.|
|`targetProgramMemberId`|ID|The ID of the loyalty program member to whom the points are transferred.|
|`sourceTransactionJournalId`|ID|The ID of the transaction journal that debited points from the source loyalty program member.|
|`targetTransactionJournalId`|ID|The ID of the transaction journal that credited points to the target loyalty program member.|

**Sample Request**


```nolang
{
"inputs": [
{
"programName": "NTORules",
"sourceProgramMembershipNumber": "N01",
"targetProgramMembershipNumber": "N02",
"programCurrencyName": "NQP Fixed Negative Trace",
"transferPoints": 5,
"additionalInformation": "Tried Transfer Points testing"
}
]
}
```

**Sample Response**


```nolang
{
"actionName":"transferPoints",
"errors":null,"invocationId":null,
"isSuccess":true,"outcome":null,
"outputValues":{
"targetTransactionJournalId":"0lVLT0000001ATa",
"programCurrencyName":"NQPFixed",
"programName":"Program001",
"pointsTransferred":10,
"sourceProgramMemberId":"0lMLT0000000OtZ",
"sourceTransactionJournalId":"0lVLT0000001ATZ",
"targetProgramMemberId":"0lMLT0000000OvB"},
"sortOrder":-1,"version":1
}
```

