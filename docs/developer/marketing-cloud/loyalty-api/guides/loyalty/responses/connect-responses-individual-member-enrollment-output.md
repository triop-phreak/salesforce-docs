---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d01ff21a7e9d161ca22b3c0828605809516818f2960d2a307c0d249578fb3bec
title: Individual Member Enrollment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-individual-member-enrollment-output.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-individual-member-enrollment-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ab897b0af864a943d85d80edd294602bb2ab68ddb13702e39ef31aec75c3c9d
products:
  - Loyalty Management
---

# Individual Member Enrollment

Output representation of the individual member enrollment create request.

## JSON example


```nolang
{
  "contactId": "003xx000004WsO8",
  "loyaltyProgramMemberId": "0lMxx00000008FJ",
  "loyaltyProgramName": "program1",
  "membershipNumber": "Member3",
  "transactionJournals": [
    {
      "activityDate": "2021-01-01T08:00:00.000Z",
      "journalSubType": "Member Enrollment",
      "journalType": "Accrual",
      "loyaltyProgram": "program1",
      "loyaltyProgramMember": "Member3",
      "referredMember": null,
      "status": "Pending",
      "transactionJournalId": "0lVxx000000029t"
    },
    {
      "activityDate": "2021-01-01T08:00:00.000Z",
      "journalSubType": "Member Referral",
      "journalType": "Accrual",
      "loyaltyProgram": "program1",
      "loyaltyProgramMember": "Member1",
      "referredMember": "Member3",
      "status": "Pending",
      "transactionJournalId": "0lVxx000000029u"
    }
  ]
}


```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`contactId`|String|The ID of the loyalty program member’s person account.|Small, 55.0|55.0|
|`loyaltyProgram​MemberId`|String|The ID of the loyalty program member record created for the member.|Small, 55.0|55.0|
|`loyaltyProgram​Name`|String|The name of the loyalty program into which the member is enrolled.|Small, 55.0|55.0|
|`membershipNumber`|String|The membership number of the enrolled member.|Small, 55.0|55.0|
|`transactionJournals`|[Transaction Journal Output](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-transaction-journal-output.md)[]|The list of transaction journals that are created.|Small, 55.0|55.0|

