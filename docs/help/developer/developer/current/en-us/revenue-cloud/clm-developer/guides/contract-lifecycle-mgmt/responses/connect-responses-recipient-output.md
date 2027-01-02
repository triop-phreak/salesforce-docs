---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 29e146da1aef51f04373bcc4c2d49513d63f80df864733f84b83ac0821cee531
title: Recipients Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/responses/connect-responses-recipient-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-recipient-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 897fd97c2adf0d614b9b1a31161a6d731cc773d85bb7fa329d425b3a5f1e63e1
products:
  - Salesforce Contracts
---

# Recipients Response

Output representation of a recipient’s personal and status information in a contract document’s signing process.

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`declined​Reason`|String|Declined reason for the signature.|Small, 61.0|61.0|
|`email`|String|Email address of the recipient.|Small, 61.0|61.0|
|`final​StatusDate​Time`|String|Final date and time of the current status.|Small, 61.0|61.0|
|`name`|String|Name of the recipient.|Small, 61.0|61.0|
|`status`|String|Status of the recipient.|Small, 61.0|61.0|
|`type`|String|Type of the recipient.|Small, 61.0|61.0|

## Sample Response


```nolang
{
  "Name": "Rishyv Misrep",
  "email": "rishyv@salesforce.com",
  "status": "Signed",
  "finalStatusDateTime": ""
}
```

