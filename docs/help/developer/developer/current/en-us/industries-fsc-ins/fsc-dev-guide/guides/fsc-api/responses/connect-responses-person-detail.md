---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7429bb554267c7639954511d35b6de1cb0dc47977c5507d2f2d967db89264d57
title: Person Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-person-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-person-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8767a370c76c4c4a746f4291de50175784f770a5d2ac76e30278057279e650c
products:
  - Financial Services
---

# Person Details

Output representation of the details of the person account, including the display name, record type, and primary phone number.

## JSON Example


```nolang
{
  "id": "001RO000002Kn5CZAT",
  "name": "John Smith",
  "recordTypeId": "012xx0000004PERAA2",
  "phone": "(555) 123-4567"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`id`|String|ID of the person account.|Big, 68.0|68.0|
|`name`|String|Display name of the person account.|Big, 68.0|68.0|
|`phone`|String|Primary phone number of the person account.|Big, 68.0|68.0|
|`recordTypeId`|String|ID of the account record type.|Big, 68.0|68.0|

