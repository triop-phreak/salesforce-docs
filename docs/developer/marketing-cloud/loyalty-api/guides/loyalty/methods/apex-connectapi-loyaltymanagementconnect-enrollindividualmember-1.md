---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa2f588af43d97f5968c32702ea129a39375efdd61ed6ad60ab856c25d5f491c
title: enrollIndividualMember(loyaltyProgramName, memberDetails)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/methods/apex-connectapi-loyaltymanagementconnect-enrollindividualmember-1.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-connectapi-loyaltymanagementconnect-enrollindividualmember-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5893f8adf47ad92d4e006fb4bc57f77d3463428106a58acfbb69d06bd3e938c9
products:
  - Loyalty Management
---

# `enrollIndividualMember(loyaltyProgramName, memberDetails)`

Enroll individual members in a loyalty program.

## API Version

55.0

## Requires Chatter

No

## Signature

`public static ConnectApi.IndividualMemberOutput enrollIndividualMember(String loyaltyProgramName, ConnectApi.IndividualMemberInput memberDetails)`



## Parameters

**_loyaltyProgramName_**

Type: String

The name of the loyalty program in which the member is enrolled.

**_memberDetails_**

Type: [`ConnectApi.IndividualMemberInput`](https://developer.salesforce.com/docs/marketing/loyalty-api/input-classes/apex-connectapi-input-individual-member-enrollment.md)

Input representation of the individual member create request.

## Return Value

Type: [`ConnectApi.IndividualMemberOutput`](https://developer.salesforce.com/docs/marketing/loyalty-api/output-classes/apex-connectapi-output-individual-member-enrollment-output.md)

## Example


```apex

public class TestIndividualEnrollment {
   Map<String, String> additionalDetails = new Map<String, String>();
   ConnectApi.MemberContactInput contact = new ConnectApi.MemberContactInput();
   additionalDetails.put('PersonMailingCity', 'Delhi');
   contact.additionalContactFieldValues = additionalDetails;
   contact.lastName = 'BBBB';
   ConnectApi.IndividualMemberInput member = new ConnectApi.IndividualMemberInput();
   member.associatedContactDetails = contact;
   DateTime myDateTime = DateTime.newInstance(2021, 1, 31, 7, 8, 16);
   member.enrollmentDate = myDateTime;
   member.membershipNumber = 'abcdefg';
   member.memberStatus = 'Active';
   ConnectApi.IndividualMemberOutput output = ConnectApi.LoyaltyManagementConnect.enrollIndividualMember('Program1',member);
}
```

