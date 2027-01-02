---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e07d67a3b1a576b832a18c1fddb74bda2f4b6e53f5a4549c4f701f76887549b
title: Document Recipient Status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/responses/connect-responses-document-recipient-status-c-c.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-document-recipient-status-c-c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02ba15599dc7c4985cbe592528903afc98bcd8f9371be79bda4fb3b86dea3949
products:
  - Salesforce Contracts
---

# Document Recipient Status

Output representation of recipient status and sequence information for the signers.

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`contract​Document​VersionId`|String|Record ID of the contract document version.|Small, 61.0|61.0|
|`hasCurrent​UserSigned`|Boolean|Indicates whether the current user has signed the document (`true`) or not (`false`). The default value is `false`.|Small, 61.0|61.0|
|`isCurrent​UserRecipient`|Boolean|Indicates whether the current user is also a signer (`true`) or not (`false`). The default value is `false`.|Small, 61.0|61.0|
|`preceding​SignersExists`|Boolean|Indicates whether the document is signed by preceding signers (`true`) or not (`false`). The default value is `false`.|Small, 61.0|61.0|
|`preceding​SignersSigned`|Boolean|Indicates whether all preceding signers have completed their signatures (`true`) or not (`false`). The default value is `false`.|Small, 61.0|61.0|
|`recipient​Sequence`|Integer|Sequence number of the current user.|Small, 61.0|61.0|
|`recipients`|[Recipients Response[]](connect-responses-recipient-output.md)|List of all the signers involved in the contract document.|Big, 61.0|61.0|

## Sample Response


```nolang
{
  "isCurrentUserRecipient": "true",
  "hasCurrentUserSigned": "true",
  "recipientSequence": "4",
  "preceddingSignersExists": "true",
  "preceedingSignersSigned": "true",
  "Recipients": [
    {
      "Name": "Rishyv Misrep",
      "email": "rishyv@salesforce.com",
      "status": "Signed",
      "finalStatusDateTime": ""
    }
  ]
}
```

