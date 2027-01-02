---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67eccd3072b6e8f3df233d721c1fb9bee7c08cff3c0c89966687d08aff149195
title: getMemberProfileUsingMembershipNumber(loyaltyProgramName, membershipNumber, programCurrencyName)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/methods/apex-connectapi-loyaltymgmt-getmemberprofilebymembershipnumber-2.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-connectapi-loyaltymgmt-getmemberprofilebymembershipnumber-2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da87cb92b751e219014b93b4a1de7eea9fa0457a36b64d1832b8bfe97f3eee20
products:
  - Loyalty Management
---

# `getMemberProfileUsingMembershipNumber(loyaltyProgramName, membershipNumber, programCurrencyName)`

Get the details of a loyalty program member using the program membership number.

## API Version

55.0

## Requires Chatter

No

## Signature

`public static ConnectApi.MemberDetailsOutput getMemberProfileUsingMembershipNumber(String loyaltyProgramName, String membershipNumber, String programCurrencyName)`



## Parameters

**_loyaltyProgramName_**

Type: String

The name of the loyalty program.

**_membershipNumber_**

Type: String

The membership number of the loyalty program member.

**_programCurrencyName_**

Type: String

The name of the loyalty program currency associated with the member.

Use this parameter to get the details of the member’s points-related information for a specific currency.

## Return Value

Type: [`ConnectApi.MemberDetailsOutput`](https://developer.salesforce.com/docs/marketing/loyalty-api/output-classes/apex-connectapi-output-member-profile-output.md)

## Example


```apex

public class TestMembershipNumber {
   ConnectApi.MemberDetailsOutput details = ConnectApi.LoyaltyManagementConnect.getMemberProfileUsingMembershipNumber('program1', 'Member15', 'ruble');
}
```

