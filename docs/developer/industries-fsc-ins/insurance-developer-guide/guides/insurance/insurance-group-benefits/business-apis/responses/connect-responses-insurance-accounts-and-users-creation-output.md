---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 916edf7d4be9d5ba216d0961154f3d5f96c787a27a28d923edb10c5b74513b00
title: Insurance Person Accounts and Users Creation Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-accounts-and-users-creation-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-accounts-and-users-creation-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14d9cfed1502371081e9ddf23f5da69e0c5b7c2e349f02be227d16ecf9ee7229
products:
  - Insurance
---

# Insurance Person Accounts and Users Creation Response

Output representation of the person account and user creation process.

## JSON Example

This is a sample JSON example for a successful API request.


```nolang
{
  "accountsAndUsersDetails": [
    {
      "groupCensusId": "0rfxx00000001Qv",
      "groupCensusMemberId": "0r6xx00000002uR",
      "personAccountId": "001xx000003GeCV"
    },
    {
      "groupCensusId": "0rfxx00000001Qv",
      "groupCensusMemberId": "0r6xx00000002uU",
      "personAccountId": "001xx000003GeCW"
    }
  ],
  "errors": [],
  "isSuccess": true
}
```

This is a sample JSON example with error.


```nolang
{
  "accountsAndUsersDetails": [
    {
      "groupCensusId": "0rfxx00000001Qr",
      "groupCensusMemberId": "0r6xx00000002sB",
      "personAccountId": "001xx000003GeE7"
    },
    {
      "groupCensusId": "0rfxx00000001Qr",
      "groupCensusMemberId": "0r6xx00000002sC",
      "personAccountId": "001xx000003GeE8"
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
|`accountsAnd​UsersDetails`|[Insurance Member Account and User Details[]](connect-responses-insurance-member-account-and-user-details-output.md)|Details of the objects that contain the IDs of the person accounts and users that are created and mapped to their source group census members.|Small, 65.0|65.0|
|`errors`|[Insurance Error[]](connect-responses-insurance-error-output.md)|Details of errors that occurred during the operation. Each error includes details about why a specific group census member failed to process.|Small, 65.0|65.0|
|`groupCensusId`|String|ID of the group census that's processed.|Small, 65.0|65.0|
|`isSuccess`|Boolean|Indicates whether the overall operation was successful (`true`) or not (`false`). If any member fails to process, this value is `false`.|Small, 65.0|65.0|

