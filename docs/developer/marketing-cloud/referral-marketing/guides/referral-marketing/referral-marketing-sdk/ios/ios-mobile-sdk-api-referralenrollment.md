---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05b21ebae44b58eba13ecaaefb2fd8766c1fd718860cb9ae4f1e2913218130bb
title: Referral Enrollment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/referral-marketing-sdk/ios/ios-mobile-sdk-api-referralenrollment.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/ios-mobile-sdk-api-referralenrollment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c292e2cd9209a6cf17797f71201b2de5a016af64e8e10a349af2855e74bd424
products:
  - Marketing
---

# Referral Enrollment

Enroll an existing or new customer to a referral promotion.

## Resource


```java
referralEnrollment(membershipNumber:promotionCode:memberStatus:version:devMode)
```


```java
referralEnrollment(contactID:promotionCode:memberStatus:version:devMode)
```


```java
referralEnrollment(firstName:lastName:email:membershipNumber:promotionCode:enrollmentChannel:memberStatus:tjStatementFrequency:tjStatementMethod:version:devMode)
```

## Signature


```kotlin
public func referralEnrollment(membershipNumber: String,
                                   promotionCode: String,
                                   memberStatus: String = MemberStatus.active.rawValue,
                                   version: String = ReferralAPIVersion.defaultVersion,
                                   devMode: Bool = false) async throws -> ReferralEnrollmentOutputModel
```


```kotlin
public func referralEnrollment(contactID: String,
                                   promotionCode: String,
                                   memberStatus: String = MemberStatus.active.rawValue,
                                   version: String = ReferralAPIVersion.defaultVersion,
                                   devMode: Bool = false) async throws -> ReferralEnrollmentOutputModel
```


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

## Input Parameters

|Parameter|Type|Description|
|---------|----|-----------|
|`contactID`|String|Required. The contact ID of the existing member. Provide either the contact ID, the membership number, or the person account details (first name, last name, and email), and not all.|
|`country`|String|The name of the country of the member.|
|`devMode`|Boolean|Indicates whether the method is run in the developer mode (`true`) or not (`false`).|
|`email`|String|Required. The email ID of the member. Provide either the contact ID, the membership number, or the person account details (first name, last name, and email), and not all.|
|`enrollmentChannel`|String|Channel used to join the referral program. Possible values are `CallCenter`, `Email`, `Franchise`, `Mobile`, `Partner`, `Pos`, `Print`, `Social`, `Store`, or `Web`. The default value is `Email`.|
|`firstName`|String|Required. The first name of the member. Provide either the contact ID, the membership number, or the person account details (first name, last name, and email), and not all.|
|`lastName`|String|Required. The last name of the member. Provide either the contact ID, the membership number, or the person account details (first name, last name, and email), and not all.|
|`memberStatus`|String|Status of the new advocate after enrollment. Possible values are `Active`, `Inactive`, or a custom value defined in your org. For example, if an advocate must be evaluated before confirming enrollment, you can create a status called `On Hold` and assign it to this field. The default value is `Active`.|
|`membershipNumber`|String|Required. The membership number of the existing member. Provide either the contact ID, the membership number, or the person account details (first name, last name, and email), and not all.|
|`promotionCode`|String|Required. The promotion code to enroll for.|
|`state`|String|The name of the state of the member.|
|`transactionalJournalFrequency`|String|Frequency at which transaction statements must be generated for the advocate. Possible values are `Monthly` or `Quarterly`. The default value is `Monthly`.|
|`transactionalJournalMethod`|String|Preferred method of receiving transaction journal statements. Possible values are `Email` or `Mail`. The default value is `Email`.|
|`version`|String|The API version.|

## Return Value

A `ReferralEnrollmentOutputModel` instance.


```java
public struct ReferralEnrollmentOutputModel: Codable

```

## Sample Output


```nolang
{
  "contactId": "003RO000003vJeU",
  "memberId": "0lMRO00000000nO",
  "membershipNumber": "DemoJun21",
  "programName": "DemoProgram",
  "promotionReferralCode": "ZB74ANSO-DemoPromo1",
  "transactionJournals": [
    {
      "activityDate": "2023-06-21T13:37:26.000Z",
      "journalSubType": "Member Enrollment",
      "journalType": "Referral",
      "membershipNumber": "DemoJun21",
      "programName": "DemoProgram",
      "status": "Processed",
      "transactionJournalId": "0lVRO00000002wV"
    }
  ]
}
```

## Output Parameters

[Referral Advocate Enrollment](https://developer.salesforce.com/docs/marketing/responses/connect-responses-referral-member-enrollment-output.md)

