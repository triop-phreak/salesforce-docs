---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d91a852d8ffb82182cc53196a6be421f1b23c8331600cf032e0fe026cf3ee73
title: Insurance Member Contact and User Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-member-contact-and-user-details-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-member-contact-and-user-details-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8acad6ef5d511dbdf257112d302fbe3e54c9c5b7dd342a42d608157b33f65c1
products:
  - Insurance
---

# Insurance Member Contact and User Details

Output representation of a member's contact and portal user details that's created.

## JSON Example


```nolang
{
  "contactId": "003abc123DEF456ghi",
  "groupCensusId": "0rfAbcDefGhiJklMno",
  "groupCensusMemberId": "0r6PrimaryMemberId",
  "userId": "005jkl789MNO012pqr"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`contactId`|String|ID of the contact record that's created.|Small, 65.0|65.0|
|`groupCensusId`|String|ID of the group census for the specific member.|Small, 65.0|65.0|
|`groupCensus​MemberId`|String|ID of the group census member who's processed.|Small, 65.0|65.0|
|`userId`|String|ID of the portal user that's created.|Small, 65.0|65.0|

