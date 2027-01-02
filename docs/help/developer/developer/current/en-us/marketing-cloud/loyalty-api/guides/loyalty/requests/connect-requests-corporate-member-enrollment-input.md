---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f69f8c3fef0c99f4636697ebaa611af467d96e159974f205481b97aa47b39c7b
title: Corporate Member Enrollment Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/requests/connect-requests-corporate-member-enrollment-input.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-requests-corporate-member-enrollment-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3fc1b9bece1e11d4b3f4881c7b3c3def6ef2915409f93abaaa268d8130cfa569
products:
  - Loyalty Management
---

# Corporate Member Enrollment Input

Input representation for creating a business account and a Corporate type Loyalty Program Member record for the member.

## Root XML tag

`<corporateMemberEnrollment>`

## JSON example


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

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additionalMember​FieldValues`|Map\<String, String>|The custom attributes of the member in the loyalty program member record. `Keys` or `Values`.|Optional|55.0|
|`associated​AccountDetails`|[Loyalty Account Input](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-requests-loyalty-account-input.md)|The business account details of the member.|Required|55.0|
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

