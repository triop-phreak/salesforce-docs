---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6bfb8fb49e868ff6123cf86a06cb36d05ae381ea2a5265a631f3127f79387de8
title: Insurance Member Account and User Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-member-account-and-user-details-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-member-account-and-user-details-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3ee2548d7da8f2f474d28caedb742f4b1f3a9b589d12589d8d84d76a688c97f
products:
  - Insurance
---

# Insurance Member Account and User Details

Output representation of a member's person account and portal user details that are created.

## JSON Example


```nolang
{
  "groupCensusId": "0rfAbcDefGhiJklMno",
  "groupCensusMemberId": "0r6PrimaryMemberId",
  "personAccountId": "003abc123DEF456ghi",
  "userId": "005jkl789MNO012pqr"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`groupCensusId`|String|ID of the group census for the specific member.|Small, 65.0|65.0|
|`groupCensus​MemberId`|String|ID of the source group census member who's processed.|Small, 65.0|65.0|
|`person​AccountId`|String|ID of the person account that's created.|Small, 65.0|65.0|
|`userId`|String|ID of the portal user that's created. This property is null if portal user creation isn't requested.|Small, 65.0|65.0|

