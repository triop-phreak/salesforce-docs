---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09f7ea8ce14dbc87685205c3d185ef157852f8c6165d099576f5781340fc4b1d
title: Save External Document Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/responses/connect-responses-save-external-document.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-save-external-document.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 583a33aad79b3f62915f1020c9e015968bb0476fd69de12be840ef95c7e4068d
products:
  - Salesforce Contracts
---

# Save External Document Output

Output representation for save external document operation.

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`id`|String|ID of an external document.|Small, 58.0|58.0|
|`isSuccess`|Boolean|The isSuccess flag for save external document operation.|Small, 58.0|58.0|
|`message`|String|The response message for save external document.|Small, 58.0|58.0|

## JSON Example


```nolang

{
   "id":"XXXXXXXX",
    "isSuccess":true,
   "message":"XYZ"
}

```

