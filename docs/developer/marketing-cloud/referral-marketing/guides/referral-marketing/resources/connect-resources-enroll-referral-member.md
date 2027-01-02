---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0494811041050adbf12ea1c4f356f09a7ed2c4b95af0c136654506dbb89ec59
title: Referral Advocate Enrollments (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/resources/connect-resources-enroll-referral-member.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/connect-resources-enroll-referral-member.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 120e52724b04604cb239d29424a0d07ba91ea637c77dfff0c378ddd51d08e644
products:
  - Marketing
---

# Referral Advocate Enrollments (POST)

Enroll an existing or new customer as an advocate of a referral promotion.

## Special Access Rules

To use this resource, your org must have person accounts enabled.

## Resource


```nolang
/referral-programs/$REFERRAL_PROGRAM_NAME/promotions/$PROMOTION_CODE/member-enrollments
```

Resource Example:


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/referral-programs/demoProgram/promotions/DemoPromo1/member-enrollments
```

## Available Version

59.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

### Root XML Tag

`referralMemberEnrollmentInput`

### JSON Examples to Enroll an Existing Referral Program Advocate to a Promotion


```nolang
{
   "membershipNumber":"M125"
}
```


```nolang
{
  "contactId": "003xx000004Wsxc"
}
```


```nolang
{
  "associatedPersonAccountDetails": {
    "firstName": "Mac",
    "lastName": "Ray",
    "email": "mray@salesforce.com",
    "allowDuplicateRecords": "false",
    "additionalPersonAccountFieldValues": {
      "attributes": {
        "country__c": "US"
      }
    }
  },
  "memberStatus": "Active",
  "transactionJournalStatementFrequency": "Monthly",
  "transactionJournalStatementMethod": "Mail",
  "enrollmentChannel": "Email",
  "additionalMemberFieldValues": {
    "attributes": {
      "state__c": "California"
    }
  }
}
```

### JSON Example to Enroll a New Customer as an Advocate of a Promotion


```nolang
{
  "membershipNumber": "M125",
  "associatedPersonAccountDetails": {
    "firstName": "Mac",
    "lastName": "Ray",
    "email": "mray@salesforce.com",
    "allowDuplicateRecords": "false",
    "additionalPersonAccountFieldValues": {
      "attributes": {
        "country__c": "US"
      }
    }
  },
  "memberStatus": "Active",
  "transactionJournalStatementFrequency": "Monthly",
  "transactionJournalStatementMethod": "Mail",
  "enrollmentChannel": "Email",
  "additionalMemberFieldValues": {
    "attributes": {
      "state__c": "California"
    }
  }
}
```

## Request Body Properties

### `additionalMemberFieldValues`

Custom field values of the advocate.

Type: Map\<String, String>. Optional. Available in version 59.0.

### `additionalPersonAccountFieldValues`

Custom field values from the advocate's person account.

Type: Map\<String, String>. Optional. Available in version 59.0.

### `associatedPersonAccountDetails`

Details of the advocate's person account.

Type: [Person Account Input](https://developer.salesforce.com/docs/marketing/referral-marketing/requests/connect-requests-person-account-input.md). Optional. This field is required only if you don’t have the contact ID or the membership number of the advocate. Available in version 59.0.

### `contactId`

Contact ID of the advocate to enroll to the referral promotion.

Type: String. Optional. This field is required only if you don’t have the person account details or the membership number of the advocate. Available in version 59.0.

### `enrollmentChannel`

Channel that the advocate has used to join the referral program.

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

Type: String. Optional. Available in version 59.0.

### `memberStatus`

Status of the new advocate after enrollment.

Possible values are:

-   `Active`
-   `Inactive`
-   Custom value - Any value you define in your org. For example, if an advocate must be evaluated before confirming enrollment, you can create a status called `On Hold` and assign it to this field.

The default value is `Active`.

Type: String. Optional. This field is required for enrolling a new advocate. Available in version 59.0.

### `membershipEndDate`

Date the advocate's referral program membership ends.

Type: String. Optional. Available in version 59.0.

### `membershipNumber`

Unique membership number of the advocate.

Type: String. Optional. This field is required only if you don’t have the person account details or the contact ID of the advocate. Available in version 59.0.

### `shouldProcessTransactionsInRealTime`

Indicates whether the transaction journals created by the API are processed as soon as they’re created (`true`) or not (`false`). The default value is `true`.

Type: Boolean. Optional. Available in version 59.0.

### `transactionJournalStatementFrequency`

Frequency at which transaction statements must be generated for the advocate.

Possible values are:

-   `Monthly`
-   `Quarterly`

Type: String. Optional. Available in version 59.0.

### `transactionJournalStatementMethod`

Preferred method of receiving transaction journal statements.

Possible values are:

-   `Email`
-   `Mail`

Type: String. Optional. Available in version 59.0.

### `isAutoEnrolled`

Indicates whether member is auto-enrolled for referral promotion (`true`) or not (`false`). The default value is `false`.

Type: Boolean. Optional. Available in version 64.0.

### `isEnrollmentActive`

Indicates if the member is enrolled for the referral promotion (`true`) or not (`false`). The default value is `true`.

Type: Boolean. Optional. Available in version 64.0.

## Response Body for POST

[Referral Member Enrollment](https://developer.salesforce.com/docs/marketing/referral-marketing/responses/connect-responses-referral-member-enrollment-output.md)

