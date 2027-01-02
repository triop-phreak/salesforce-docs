---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2eb688ba43c069c8e50f271759a1178c7951f88e88b09ed509bfc5653baac62
title: Corporate Member Enrollment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-corporate-member-enrollment-output.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-corporate-member-enrollment-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c08c2218ed2a79e807eb040fb83883a37b91e42d70d487d6915f844b6364ae7
products:
  - Loyalty Management
---

# Corporate Member Enrollment

Output representation of the corporate member enrollment create request.

## JSON example


```nolang
* accountId: *001xx000003GgHX*
* loyaltyProgramMemberId: *0lMxx00000008K9*
* loyaltyProgramName: *program1*
* membershipNumber: *Member6*
* transactionJournals
    * [Item 1]
        * activityDate: *2021-01-01T08:00:00.000Z*
        * journalSubType: *Member Enrollment*
        * journalType: *Accrual*
        * loyaltyProgram: *program1*
        * loyaltyProgramMember: *Member6*
        * referredMember: *null*
        * status: *Pending*
        * transactionJournalId: *0lVxx00000002Ej*
    * [Item 2]
        * activityDate: *2021-01-01T08:00:00.000Z*
        * journalSubType: *Member Referral*
        * journalType: *Accrual*
        * loyaltyProgram: *program1*
        * loyaltyProgramMember: *Member1*
        * referredMember: *Member6*
        * status: *Pending*
        * transactionJournalId: *0lVxx00000002Ek*


```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`accountId`|String|The ID of the loyalty program member’s business account.|Small, 55.0|55.0|
|`loyaltyProgramMemberId`|String|The ID of the loyalty program member record created for the member.|Small, 55.0|55.0|
|`loyaltyProgramName`|String|The name of the loyalty program into which the member enrolled.|Small, 55.0|55.0|
|`membershipNumber`|String|The membership number of the enrolled member.|Small, 55.0|55.0|
|`transactionJournals`|[Transaction Journal Output](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-transaction-journal-output.md)[]|The list of transaction journals that are created.|Small, 55.0|55.0|

