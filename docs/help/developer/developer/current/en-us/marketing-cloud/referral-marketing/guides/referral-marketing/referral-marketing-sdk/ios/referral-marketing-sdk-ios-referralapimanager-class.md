---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 259fa8e54ea3fcfb501af92cd46896d9834c754c357ed5a458214944457d0b89
title: ReferralAPIManager
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/referral-marketing-sdk/ios/referral-marketing-sdk-ios-referralapimanager-class.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/referral-marketing-sdk-ios-referralapimanager-class.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d9a50dc2883f886efda9a1fc9d0985966ff25bdfb33cc7cf7f58897607a4c57
products:
  - Marketing
---

# ReferralAPIManager

The `ReferralAPIManager` class invokes and manages referral-related REST API requests. Use this class to interact with the Salesforce Referral Marketing APIs and manage referral-related operations.

## Methods

## referralEnrollment

Enroll an existing member to a given promotion using the membership number.


```kotlin
public func referralEnrollment(membershipNumber: String,
                                   promotionCode: String,
                                   memberStatus: String = MemberStatus.active.rawValue,
                                   version: String = ReferralAPIVersion.defaultVersion,
                                   devMode: Bool = false) async throws -> ReferralEnrollmentOutputModel
```

Enroll an existing member to a given promotion using the contact ID.


```kotlin
public func referralEnrollment(contactID: String,
                                   promotionCode: String,
                                   memberStatus: String = MemberStatus.active.rawValue,
                                   version: String = ReferralAPIVersion.defaultVersion,
                                   devMode: Bool = false) async throws -> ReferralEnrollmentOutputModel
```

Enroll a new member to a given promotion.


```kotlin
public func referralEnrollment(firstName: String,
                                   lastName: String,
                                   email: String,
                                   membershipNumber: String,
                                   promotionCode: String,
                                   enrollmentChannel: ReferralEnrollmentChannel = ReferralEnrollmentChannel.mobile,
                                   memberStatus: String = MemberStatus.active.rawValue,
                                   tjStatementFrequency: TransactionJournalStatementFrequency = .monthly,
                                   tjStatementMethod: TransactionJournalStatementMethod = .email,
                                   version: String = ReferralAPIVersion.defaultVersion,
                                   devMode: Bool = false) async throws -> ReferralEnrollmentOutputModel
```

|Parameter|Type|Description|
|---------|----|-----------|
|`contactID`|String|Required. The contact ID of the existing member. Provide either the contact ID, the membership number, or the person account details (first name, last name, and email), and not all.|
|`country`|String|The name of the country of the member.|
|`devMode`|Boolean|Indicates whether the method is run in the developer mode (`true`) or not (`false`).|
|`email`|String|Required. The email ID of the member.|
|`enrollmentChannel`|String|Channel used to join the referral program. Possible values are `CallCenter`, `Email`, `Franchise`, `Mobile`, `Partner`, `Pos`, `Print`, `Social`, `Store`, or `Web`. The default value is `Email`.|
|`firstName`|String|Required. The first name of the member. Provide either the contact ID, the membership number, or the person account details (first name, last name, and email), and not all.|
|`lastName`|String|Required. The last name of the member. Provide either the contact ID, the membership number, or the person account details (first name, last name, and email), and not all.|
|`memberStatus`|String|Status of the new advocate after enrollment. Possible values are `Active`, `Inactive`, or a custom value defined in your org. For example, if an advocate must be evaluated before confirming enrollment, you can create a status called `On Hold` and assign it to this field. The default value is `Active`.|
|`membershipNumber`|String|Required. The membership number of the existing member. Provide either the contact ID, the membership number, or the person account details (first name, last name, and email), and not all.|
|`promotionCode`|String|Required. The promotion code to enroll for.|
|`state`|String|The name of the state of the member.|
|`transactionalJournalFrequency`|String|The frequency at which transaction statements must be generated for the advocate. Possible values are `Monthly` or `Quarterly`. The default value is `Monthly`.|
|`transactionalJournalMethod`|String|Preferred method of receiving transaction journal statements. Possible values are `Email` or `Mail`. The default value is `Email`.|
|`version`|String|The API version.|

## referralEvent

Send referral emails to the given recipients.


```kotlin
public func referralEvent(emails: [String],
                              referralCode: String,
                              eventType: ReferralEventType = .refer,
                              version: String = ReferralAPIVersion.defaultVersion,
                              devMode: Bool = false) async throws -> ReferralEventOutputModel
```

|Parameter|Type|Description|
|---------|----|-----------|
|`devMode`|Boolean|Indicates whether the method is run in the developer mode (`true`) or not (`false`).|
|`emails`|String[]|Required. A list of recipient emails to share the referral code with.|
|`eventType`|String|The type of event. Possible values are `Enrollment`, `Purchase`, or `Refer`. The default value is `Refer`.|
|`referralCode`|String|Required. The referral code to share with the recipients.|
|`version`|String|The API version.|

