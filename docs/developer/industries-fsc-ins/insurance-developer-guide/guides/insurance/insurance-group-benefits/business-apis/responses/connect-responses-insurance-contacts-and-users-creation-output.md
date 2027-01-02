---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5683892c1b2c79e3a87ae8b29e68f8b9d52cc780960585ba5e56960322a15fd
title: Insurance Contacts and Users Creation Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-contacts-and-users-creation-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-contacts-and-users-creation-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 358b12eeb5bc3462e1c4c46f381e5330ed2d1d3d1053172523d4e1d863ccfd8b
products:
  - Insurance
---

# Insurance Contacts and Users Creation Response

Output representation of the contact and user creation process.

## JSON Example

This is a sample JSON example for a successful API request.


```nolang
{
  "isSuccess": true,
  "groupCensusId": "0rfAbcDefGhiJklMno",
  "contactsAndUsersDetails": [
    {
      "groupCensusId": "0rfAbcDefGhiJklMno",
      "groupCensusMemberId": "0r6PrimaryMemberId",
      "contactId": "003abc123DEF456ghi"
    },
    {
      "groupCensusId": "0rfAbcDefGhiJklMno",
      "groupCensusMemberId": "0r6DependentMemberId",
      "contactId": "003stu456VWX789yz"
    }
  ],
  "errors": []
}
```

This is a sample JSON example with error.


```nolang
{
  "contactsAndUsersDetails": [
    {
      "groupCensusId": "0rfxx00000001Qr",
      "groupCensusMemberId": "0r6xx00000002sB",
      "contactId": "001xx000003Gdl5AAC"
    },
    {
      "groupCensusId": "0rfxx00000001Qr",
      "groupCensusMemberId": "0r6xx00000002sC",
      "contactId": "001xx000003Gdl5BAC"
    }
  ],
  "errors": [
    {
      "additionalInfo": {},
      "code": "SF-0004-0047",
      "message": "Ensure to set the isPortalUser flag to true for group census members 0r6xx00000002sB,0r6xx00000002sC."
    }
  ],
  "isSuccess": true
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`contactsAnd​UsersDetails`|[Insurance Member Contact and User Details[]](connect-responses-insurance-member-contact-and-user-details-output.md)|Details of contacts and users that are created.|Small, 65.0|65.0|
|`errors`|[Insurance Error[]](connect-responses-insurance-error-output.md)|Errors that occurred during the process.|Small, 65.0|65.0|
|`groupCensusId`|String|ID of the group census that's processed.|Small, 65.0|65.0|
|`isSuccess`|Boolean|Indicates whether the operation is successful (`true`) or not (`false`).|Small, 65.0|65.0|

