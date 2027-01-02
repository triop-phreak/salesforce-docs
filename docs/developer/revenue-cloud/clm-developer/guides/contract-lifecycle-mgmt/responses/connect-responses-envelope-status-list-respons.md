---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f27f234d54e8f6fa850104b8d1f3d1df93bd9947336c83b6f6a7cd44a129acb
title: Envelope Status List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/responses/connect-responses-envelope-status-list-respons.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-envelope-status-list-respons.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e2494fb4390e5e2461de24e2c8a6a942753b2bb89dfa3f39e1b86618e53ac7b
products:
  - Salesforce Contracts
---

# Envelope Status List

Output representation of the envelope status update request.

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`signatureStatus`|[Envelope Status[]](connect-responses-envelope-status-respons.md)|List of all the envelope IDs with their status.|Small, 56.0|56.0|
|`sourceObjectId`|String|ID of the parent object.|Small, 56.0|56.0|
|`totalEnvelopes​ToBeUpdated`|Integer|Total number of envelopes to be updated.|Small, 56.0|56.0|
|`totalEnvelopes​Updated`|Integer|Actual count of envelopes updated.|Small, 56.0|56.0|

## JSON Example


```nolang

{
   "totalEnvelopesToBeUpdated":"",
   "totalEnvelopesUpdated":"",
   "signatureStatus:{"envelopeId1":{"success":false,"error":"errorcode","message":"errormessage"},
                          "envelopeId2":{"success":true, status:"Completed"}}
}
```

