---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7b43197986c8dd7bcb84be8a4aacce53983b401d763ad5663f700b7f0d268ad
title: Claim Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/responses/connect-responses-create-claim-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-create-claim-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6510d75cd2ba1fd8b92232ddcbd1ef1aba9f6c59c0951c55770391d1c353e72
products:
  - Insurance
---

# Claim Response

Output representation for a created or updated claim.

## JSON Example


```nolang
{
     "claimId": "0Zkxx000000001dEAA",
     "isSuccess": true,
     "errors": []
     }
```

## Properties

|Name|Type|Description|Filter Group and Version|Available Version|
|----|----|-----------|------------------------|-----------------|
|`claimId`|String|ID of the claim that's created or updated.|Big, 65.0|65.0|
|`errors`|[Error Detail[]](connect-responses-error-details.md)|List of errors, including detailed information about each error.|Big, 65.0|65.0|
|`isSuccess`|Boolean|Indicates whether the operation is successful (`true`) or not (`false`).|Big, 65.0|65.0|

