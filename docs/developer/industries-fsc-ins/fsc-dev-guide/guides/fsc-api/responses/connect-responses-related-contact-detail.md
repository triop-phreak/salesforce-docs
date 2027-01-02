---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5ec8a59a7b0fcad48944c09ed59706fbfbae3c1e6af87cd717ebb05df50b48c
title: Related Contact Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-related-contact-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-related-contact-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a588f66a643d6b49753a960e19a046881dba5cf073b07ec50de752ad21182881
products:
  - Financial Services
---

# Related Contact Details

Output representation of the details of an individual associated with the person account, including external individuals such as an accountant or attorney.

## JSON Example


```nolang
{
  "id": "0zmxx000000CCR01A",
  "relatedContactId": "003xx000004JANEAA",
  "relatedContactName": "Jane Smith",
  "relatedRoleName": "Spouse",
  "isActive": true,
  "url": "/lightning/r/ContactContactRelation/0zmxx000000CCR01A/view"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`id`|String|ID of the relationship record.|Big, 68.0|68.0|
|`isActive`|Boolean|Indicates whether the relationship is active (`true`) or not (`false`).|Big, 68.0|68.0|
|`relatedContactId`|String|ID of the related contact.|Big, 68.0|68.0|
|`relatedContactName`|String|Display name of the related contact.|Big, 68.0|68.0|
|`relatedRoleName`|String|Role of the related contact, for example, Child.|Big, 68.0|68.0|
|`url`|String|URL of the relationship record.|Big, 68.0|68.0|

