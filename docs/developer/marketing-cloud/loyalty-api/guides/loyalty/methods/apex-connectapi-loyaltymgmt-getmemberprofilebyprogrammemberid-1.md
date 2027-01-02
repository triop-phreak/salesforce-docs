---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: acfe6155165120d6f536c1164134505ea06c95ea4ef4156796a670f2cf298e6c
title: getMemberProfileUsingLoyaltyProgramMemberId(loyaltyProgramName, memberId, programCurrencyName)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/methods/apex-connectapi-loyaltymgmt-getmemberprofilebyprogrammemberid-1.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-connectapi-loyaltymgmt-getmemberprofilebyprogrammemberid-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9804707b3313ea9f51b1c5c6af200bc9b717ff7879f9da37563a7a0972e94cbe
products:
  - Loyalty Management
---

# `getMemberProfileUsingLoyaltyProgramMemberId(loyaltyProgramName, memberId, programCurrencyName)`

Get the details of a loyalty program member using the program member ID.

## API Version

55.0

## Requires Chatter

No

## Signature

`public static ConnectApi.MemberDetailsOutput getMemberProfileUsingLoyaltyProgramMemberId(String loyaltyProgramName, String memberId, String programCurrencyName)`



## Parameters

**_loyaltyProgramName_**

Type: String

The name of the loyalty program.

**_memberId_**

Type: String

The ID of the loyalty program member.The ID of the loyalty program member.

**_programCurrencyName_**

Type: String

The name of the loyalty program currency associated with the member.

Use this parameter to get the details of the member’s points-related information for a specific currency.

## Return Value

Type: [`ConnectApi.MemberDetailsOutput`](https://developer.salesforce.com/docs/marketing/loyalty-api/output-classes/apex-connectapi-output-member-profile-output.md)

## Example


```apex

public class TestMemberId {
   ConnectApi.MemberDetailsOutput details = ConnectApi.LoyaltyManagementConnect.getMemberProfileUsingLoyaltyProgramMemberId('program1', '0lMxx00000007XlEAI', 'ruble');
}
```

