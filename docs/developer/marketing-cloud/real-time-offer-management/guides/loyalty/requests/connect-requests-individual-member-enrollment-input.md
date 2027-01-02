---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62c8e5ff2fad849ab67796df67ed3072a5185adcf1d93ed056a5e17c080d5db3
title: Individual Member Enrollment Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/requests/connect-requests-individual-member-enrollment-input.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-individual-member-enrollment-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54058c315c15ca40388dde83765814590ab0044bd38d2266dfaf7c86ddc2ae6b
products:
  - Marketing
---

# Individual Member Enrollment Input

Input representation for creating a person account and an Individual type Loyalty Program Member record for the member.

## Root XML tag

`<individualMemberEnrollment>`

## JSON example


```nolang
{
  "enrollmentDate" : "2021-01-01T00:00:00",
  "membershipNumber" : "Member1",
  "associatedContactDetails" : {
    "firstName" : "Name1",
    "lastName" : "Name2",
    "email" : "ab@email.com",
    "allowDuplicateRecords" : "false",
    "additionalContactFieldValues" : {
      "attributes" : {
        "PersonMailingCity" : "Delhi",
        "CustomNumber__c" : "20.0"      }
    }
  },

  "memberStatus" : "Active",
  "referredBy" : "Member2",
  "referredByMemberReferralCode" : "MPX12adf",
  "createTransactionJournals" : "true",
  "processAsync" : "false",
  "transactionJournalStatementFrequency" : "Monthly",
  "transactionJournalStatementMethod" : "Mail",
  "enrollmentChannel" : "Email",
  "canReceivePromotions": "true",
  "canReceivePartnerPromotions" : "true",
  "membershipEndDate" : "2022-01-01T00:00:00",
  "relatedCorporateMembershipNumber" : "Member3",
  "additionalMemberFieldValues" : {
    "attributes" : {
      "CustomBoolean__c" : "true"    }
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additional​Member​FieldValues`|Map\<String, String>|The custom attributes of the member in the loyalty program member record. `Keys` or `Values`.|Required|55.0|
|`associated`[`Contact`](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-loyalty-contact-input.md)`​Details`|[Loyalty Contact Input](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-loyalty-contact-input.md)|The person account record details of the individual type member.|Required|55.0|
|`can​Receive​Partner​Promotions`|Boolean|Indicates whether the member can receive partner promotions for the program (`true`) or not (`false`).|Optional|55.0|
|`can​Receive​Promotions`|Boolean|Indicates whether the loyalty program member can receive promotions.|Optional|55.0|
|`create​Transaction​Journals`|Boolean| |Optional|55.0|
|`enrollment​Channel`|String|The channel used to by loyalty program member to enroll in to the loyalty program.|Optional|55.0|
|`enrollment​Date`|Date|The date on which the loyalty program member is enrolled in to the loyalty program. The format is: `YYYY-MM-DDTHH:mm:ss`. For example: `2020-09-08T00:00:00`. This field must be provided in the org’s configured timezone, not in Central UTC. The system doesn't convert this value from UTC to org timezone internally. In other words, the provided datetime already represents the correct org-local enrollment date and time.|Required|55.0|
|`memberStatus`|String|The status of the loyalty program member. Possible values are `Active`, `Inactive`, or `Custom`.|Required|55.0|
|`membership​EndDate`|String|The date on which the loyalty program member's membership ends.|Optional|55.0|
|`membership​Number`|String|The unique membership number of the loyalty program member.|Required|55.0|
|`processAsync`|Boolean|Indicates whether to process the enrollment asynchronously (`true`) or synchronously (`false`). If `true`, the API validates the request, creates or finds the person account, and creates the loyalty program member record with the `Provisioning` member status. The API then returns a response without transaction journals, and Loyalty Management completes the enrollment in the background. Loyalty Management creates the member's default tier and currency records, as synchronous enrollment does. If `createTransactionJournals` is `true`, it also creates the transaction journals. Finally, it changes the member status to the `memberStatus` value in the request. Until the status changes, the member has no tier or currency records. If the background processing fails, the member status stays `Provisioning`. If `false`, the API completes all enrollment tasks before it returns the response. The default value is `false`.|Optional|69.0|
|`referredBy`|String|The membership number of the loyalty program member who has referred the member.|Optional|55.0|
|`referred​ByMember​ReferralCode`|String|The referral code of the loyalty program member who has referred the member.|Optional|57.0|
|`related​Corporate​MembershipNumber`|String|External corporate membership number of the member.|Optional|55.0|
|`transaction​JournalStatement​Frequency`|String|The frequency at which transaction journal statements must be delivered to the member. Possible values are `Monthly` or `Quarterly`.|Optional|55.0|
|`transaction​JournalStatement​Method`|String|The method used to deliver transaction journal statements to the member. Possible values are `Mail` or `Email`.|Optional|55.0|

Indicates whether to create the transaction journal records ( \<codeph otherprops="nolang">true\</codeph> ) or not ( \<codeph otherprops="nolang">false\</codeph> ). The transaction journal records are created to:

-   Credit points to the member for enrolling.
-   Credit points to the member who has referred the new member.

Possible values are:

-   `Pos`
-   `Web`
-   `Email`
-   `CallCenter`
-   `Social`
-   `Mobile`
-   `Store`
-   `Franchise`
-   `Partner`
-   `Print`

