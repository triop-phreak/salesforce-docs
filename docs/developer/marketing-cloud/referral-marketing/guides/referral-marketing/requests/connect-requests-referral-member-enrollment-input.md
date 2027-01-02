---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70b074f7ab47272c891bec670feb64798e70dbc73c00511c1c24b77c60abdc93
title: Referral Advocate Enrollment Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/requests/connect-requests-referral-member-enrollment-input.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/connect-requests-referral-member-enrollment-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8a68d8c0d1a8561b62be2d6a2c681a352a64b5fd581fd1aeca0e3845748c10f
products:
  - Marketing
---

# Referral Advocate Enrollment Input

Input representation of the request to enroll an advocate to a referral promotion.

## Root XML Tag

`referralMemberEnrollmentInput`

## JSON Examples to Enroll an Existing Referral Program Advocate to a Promotion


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

## JSON Example to Enroll a New Customer as an Advocate of a Promotion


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

## Properties

### `additionalMemberFieldValues`

**Type:** Map\<String, String>

**Description:** Custom field values of the advocate.

**Required or Optional:** Optional

**Available Version:** 59.0

### `additionalPersonAccountFieldValues`

**Type:** Map\<String, String>

**Description:** Custom field values from the advocate's person account.

**Required or Optional:** Optional

**Available Version:** 59.0

### `associatedPersonAccountDetails`

**Type:** [Person Account Input](https://developer.salesforce.com/docs/marketing/referral-marketing/guide/connect-requests-person-account-input.md)

**Description:** Details of the advocate's person account.

**Required or Optional:** Optional. This field is required only if you don’t have the contact ID or the membership number of the advocate.

**Available Version:** 59.0

### `contactId`

**Type:** String

**Description:** Contact ID of the advocate to enroll to the referral promotion.

**Required or Optional:** Optional. This field is required only if you don’t have the person account details or the membership number of the advocate.

**Available Version:** 59.0

### `enrollmentChannel`

**Type:** String

**Description:** Channel that the advocate has used to join the referral program. Possible values are:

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

**Required or Optional:** Optional

**Available Version:** 59.0

### `memberStatus`

**Type:** String

**Description:** Status of the new advocate after enrollment.

Possible values are:

-   `Active`
-   `Inactive`
-   Custom value - Any value you define in your org. For example, if an advocate must be evaluated before confirming enrollment, you can create a status called `On Hold` and assign it to this field.

The default value is `Active`.

**Required or Optional:** Optional. This field is required for enrolling a new advocate.

**Available Version:** 59.0

### `membershipEndDate`

**Type:** String

**Description:** Date the advocate's referral program membership ends.

**Required or Optional:** Optional

**Available Version:** 59.0

### `membershipNumber`

**Type:** String

**Description:** Unique membership number of the advocate.

**Required or Optional:** Optional. This field is required only if you don’t have the person account details or the contact ID of the advocate.

**Available Version:** 59.0

### `shouldProcessTransactionsInRealTime`

**Type:** Boolean

**Description:** Indicates whether the transaction journals created by the API are processed as soon as they’re created (`true`) or not (`false`). The default value is `true`.

**Required or Optional:** Optional

**Available Version:** 59.0

### `transactionJournalStatementFrequency`

**Type:** String

**Description:** Frequency at which transaction statements must be generated for the advocate.

Possible values are:

-   `Monthly`
-   `Quarterly`

**Required or Optional:** Optional

**Available Version:** 59.0

### `transactionJournalStatementMethod`

**Type:** String

**Description:** Preferred method of receiving transaction journal statements.

Possible values are:

-   `Email`
-   `Mail`

**Required or Optional:** Optional

**Available Version:** 59.0

### `isAutoEnrolled`

**Type:** Boolean

**Description:** Indicates whether member is auto-enrolled for referral promotion (`true`) or not (`false`). The default value is `false`.

**Required or Optional:** Optional

**Available Version:** 64.0

### `isEnrollmentActive`

**Type:** Boolean

**Description:** Indicates if the member is enrolled for the referral promotion (`true`) or not (`false`). The default value is `true`.

**Required or Optional:** Optional

**Available Version:** 64.0

