---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85244f6916cf8c0a31140db589c6acc24221ab8f264d3d62bd4f358f179f18db
title: ReferralsRepository
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/referral-marketing-sdk/android/referral-marketing-sdk-android-referralsrepository-class.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/referral-marketing-sdk-android-referralsrepository-class.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d39635644b0e4880d6fcfefc494747727db03672a4fa72dfb7f71bc407d9e43e
products:
  - Marketing
---

# ReferralsRepository

The `ReferralsRepository` interface invokes and manages referral-related REST API requests. Use this class to interact with the Salesforce Referral Marketing APIs and manage referral-related operations.

The `ReferralsRepository` interface class provides these methods:

## enrollNewCustomerAsAdvocateOfPromotion

Enroll a new member to a given promotion.


```kotlin
val result: ApiResponse<ReferralEnrollmentResponse> = repository.enrollNewCustomerAsAdvocateOfPromotion(firstName = "John",
                                                                                                        lastName = "Doe",
                                                                                                        email = "john.doe@example.com",
                                                                                                        promotionName  = "Referral Program",
                                                                                                        promotionCode  = "PromoCode"
                                                                                                    )
```

### `country`

**Type:** String

**Description:** The name of the country of the member.

### `email`

**Type:** String

**Description:** Required. The email ID of the member.

### `enrollmentChannel`

**Type:** String

**Description:** Channel used to join the referral program. Possible values are `CallCenter`, `Email`, `Franchise`, `Mobile`, `Partner`, `Pos`, `Print`, `Social`, `Store`, or `Web`. The default value is `Email`.

### `firstName`

**Type:** String

**Description:** Required. The first name of the member.

### `lastName`

**Type:** String

**Description:** Required. The last name of the member.

### `memberStatus`

**Type:** String

**Description:** Status of the new advocate after enrollment. Possible values are `Active`, `Inactive`, or a custom value defined in your org. For example, if an advocate must be evaluated before confirming enrollment, you can create a status called `On Hold` and assign it to this field. The default value is `Active`.

### `promotionName`

**Type:** String

**Description:** Required. The promotion name to enroll for.

### `promotionCode`

**Type:** String

**Description:** Required. The promotion code to enroll for.

### `state`

**Type:** String

**Description:** The name of the state of the member.

### `transactionalJournalFrequency`

**Type:** String

**Description:** Frequency at which transaction statements must be generated for the advocate. Possible values are `Monthly` or `Quarterly`. The default value is `Monthly`.

### `transactionalJournalMethod`

**Type:** String

**Description:** Preferred method of receiving transaction journal statements. Possible values are `Email` or `Mail`. The default value is `Email`.

## enrollExistingAdvocateToPromotionWithMembershipNumber

Enroll an existing member to a given promotion using the membership number.


```kotlin
val result: ApiResponse<ReferralEnrollmentResponse> = repository.enrollExistingAdvocateToPromotionWithMembershipNumber(
                        promotionName = "Referral Program", promotionCode = "PromoCode", membershipNumber = "1234567890"
                    )
```

### `promotionName`

**Type:** String

**Description:** Required. The promotion name to enroll for.

### `promotionCode`

**Type:** String

**Description:** Required. The promotion code to enroll for.

### `membershipNumber`

**Type:** String

**Description:** Required. The membership number of the existing member.

## enrollExistingAdvocateToPromotionWithContactId

Enroll an existing member to a given promotion using the contact ID.


```kotlin
val result: ApiResponse<ReferralEnrollmentResponse> = repository.enrollExistingAdvocateToPromotionWithContactId(
                        promotionName = "Referral Program", promotionCode = "PromoCode", contactId = "0c12sed3456kpPl"
                    )
```

### `promotionName`

**Type:** String

**Description:** Required. The promotion name to enroll for.

### `promotionCode`

**Type:** String

**Description:** Required. The promotion code to enroll for.

### `contactId`

**Type:** String

**Description:** Required. The contact ID of the existing member.

## enrollExistingAdvocateToNewPromotion

Enroll an existing member to a new promotion.


```kotlin
val result: ApiResponse<ReferralEnrollmentResponse> = repository.enrollExistingAdvocateToNewPromotion(
                        promotionName = "Referral Program", promotionCode = "PromoCode""
                    )
```

### `promotionName`

**Type:** String

**Description:** Required. The promotion name to enroll for.

### `promotionCode`

**Type:** String

**Description:** Required. The promotion code to enroll for.

## sendReferrals

Send referral emails to the given recipients.


```kotlin
val eventOutput: ApiResponse<ReferralEventResponse> = repository.sendReferrals(referralCode = "ReferralCode", emails = listOf("john.doe@example.com")
```

### `referralCode`

**Type:** String

**Description:** Required. The referral code to share with the recipients.

### `emails`

**Type:** List\<String>

**Description:** Required. A list of recipient emails to share the referral code with.

