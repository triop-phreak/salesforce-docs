---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 325494dc85f595bb3f2f592c13d05533de44ceee5f062214c6bd7316f290b36b
title: enrollCorporateMember(loyaltyProgramName, memberDetails)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/methods/apex-connectapi-loyaltymanagementconnect-enrollcorporatemember-1.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-connectapi-loyaltymanagementconnect-enrollcorporatemember-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7211a7e5b5ee4f4395784698090874ec07fa58c264d6781b80822effb6d943fd
products:
  - Loyalty Management
---

# `enrollCorporateMember(loyaltyProgramName, memberDetails)`

Enroll corporate members in a loyalty program.

## API Version

55.0

## Requires Chatter

No

## Signature

`public static ConnectApi.CorporateMemberOutput enrollCorporateMember(String loyaltyProgramName, ConnectApi.CorporateMemberInput memberDetails)`



## Parameters

**_loyaltyProgramName_**

Type: String

The name of the loyalty program in which the member is enrolled.

**_memberDetails_**

Type: [`ConnectApi.CorporateMemberInput`](https://developer.salesforce.com/docs/marketing/loyalty-api/input-classes/apex-connectapi-input-corporate-member-enrollment.md)

Input representation of the corporate member create request.

## Return Value

Type: [`ConnectApi.CorporateMemberOutput`](https://developer.salesforce.com/docs/marketing/loyalty-api/output-classes/apex-connectapi-output-corporate-member-enrollment-output.md)

## Example


```apex

public class TestCorporateEnrollment {
   Map<String, String> additionalDetails = new Map<String, String>();
   ConnectApi.MemberAccountInput account = new ConnectApi.MemberAccountInput();
   additionalDetails.put('BillingCity', 'Delhi');
   account.additionalAccountFieldValues = additionalDetails;
   account.name = 'BBBB';
   ConnectApi.CorporateMemberInput member = new ConnectApi.CorporateMemberInput();
   member.associatedAccountDetails = account;
   DateTime myDateTime = DateTime.newInstance(2021, 1, 31, 7, 8, 16);
   member.enrollmentDate = myDateTime;
   member.membershipNumber = 'abcdefgh';
   member.memberStatus = 'Active';
   ConnectApi.CorporateMemberOutput output = ConnectApi.LoyaltyManagementConnect.enrollCorporateMember('Program-999',member);
}
```

