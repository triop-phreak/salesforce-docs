---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 179235ac091f4539b4d92a84939ebe5a859673060aa6fca0216eafac9ae439e6
title: Corporate Member Enrollments
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/resources/connect-resources-enroll-corporate-member.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-enroll-corporate-member.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4698863484ed74497487e49cd07a7e8f12b7338e7198e0b815a170f763f85b9f
products:
  - Loyalty Management
---

# Corporate Member Enrollments

Enroll corporate members in a loyalty program. Create a business account and a Corporate type loyalty program member record for the new member.

To use this resource, Person Accounts must be enabled in your org. The profile of the user who executes the resource must have Business Account selected as the default record type for business accounts. If the profile of the user has a different record type selected as the default record type for business accounts, an Account record of the selected record type is created for the member.

## Resource


```nolang
/loyalty-programs/${loyaltyProgramName}/corporate-member-enrollments
```

## Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/vXX.X
/loyalty-programs/program1/corporate-member-enrollments
```

## Available Version

55.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

**Root XML Tag**

`<corporateMemberEnrollment>`

**JSON Example**


```nolang
{
    "enrollmentDate" : "2021-01-01T05:05:05",
    "membershipNumber" : "Member123",
    "associatedAccountDetails" : {
        "name" : "Name1",
        "phone" : "908989898",
        "website" : "www.ab.com",
        "allowDuplicateRecords" : "false",
        "additionalAccountFieldValues" : {
            "attributes" : {
                "CustomNumber__c" : "20.0"
            }
        }
    },
    "memberStatus" : "Active",
    "referredBy" : "Member12", 
    "referredByMemberReferralCode" : "MPX12adf",
    "createTransactionJournals" : "true", 
    "transactionJournal​StatementFrequency" : "Monthly", 
    "additionalMember​FieldValues" : {
        "attributes" : {
            "CustomBoolean__c" : "true"
        }
    }
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additionalMember​FieldValues`|Map\<String, String>|The custom attributes of the member in the loyalty program member record. `Keys` or `Values`.|Optional|55.0|
|`associated​AccountDetails`|[Loyalty Account Input](https://developer.salesforce.com/docs/marketing/loyalty-api/requests/connect-requests-loyalty-account-input.md)|The business account details of the member.|Required|55.0|
|`canReceivePartner​Promotions`|Boolean|Indicates whether the member can receive partner promotions for the program (`true`) or not (`false`).|Optional|55.0|
|`canReceive​Promotions`|Boolean|Indicates whether the member can receive promotions for the program.|Optional|55.0|
|`createTransaction​Journals`|Boolean|Indicates whether to create the transaction journal records ( `true` ) or not ( `false` ): The transaction journal records are created to Credit points to the member for enrolling or Credit points to the member who has referred the new member.|Optional|55.0|
|`enrollment​Channel`|String|The channel used by members to enroll into a loyalty program.|Optional|55.0|
|`enrollmentDate`|String|The date on which a member is enrolled.|Required|55.0|
|`memberStatus`|String|Status of the member. Possible values are `Active`, `Inactive`, or `Custom value`.|Required|55.0|
|`membership​EndDate`|String|The date on which the loyalty program member's membership ends.|Optional|55.0|
|`membershipNumber`|String|The unique membership number of the loyalty program member.|Required|55.0|
|`referredBy`|String|The ID of the loyalty program member who has referred the member.|Optional|55.0|
|`referredBy​MemberReferral​Code`|String|The referral code of the loyalty program member who has referred the member.|Optional|57.0|
|`transactionJournal​StatementFrequency`|String|The frequency at which transaction journal statements must be delivered to the member. Possible values are `Daily`, `Monthly`, or `Yearly`.|Optional|55.0|
|`transactionJournal​StatementMethod`|String|The method used to deliver transaction journal statements to the member. Possible values are `Email` or `Mail`.|Optional|55.0|

Possible values are:

-   `CallCenter`
-   `Email`
-   `Franchise`
-   `Mobile`
-   `Partner`
-   `Pos`
-   `Print`
-   `Social`
-   `Store`
-   `Web`

## Response Body for POST

[Corporate Member Enrollment](https://developer.salesforce.com/docs/marketing/loyalty-api/responses/connect-responses-corporate-member-enrollment-output.md)

