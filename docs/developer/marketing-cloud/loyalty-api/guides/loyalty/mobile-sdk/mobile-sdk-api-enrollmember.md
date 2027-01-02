---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ecf17f961094825b20789a22d3875ac3d622edf98ee164738f8bf190ebf961c2
title: Individual Member Enrollments
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/mobile-sdk-api-enrollmember.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-api-enrollmember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d056e458f1cfbaec5ccfa3cb2f6d93f07e014707c562df335a3bc5a3d5c06aa
products:
  - Loyalty Management
---

# Individual Member Enrollments

Enroll an individual member in a loyalty program, while asynchronously sending data to the Individual Member Enrollments API.

## Resource


```java
postEnrollment(membershipNumber:firstName:lastName:email:phone:emailNotification:version:)
```

## Signature


```java
public func postEnrollment(
    membershipNumber: String,
    firstName: String,
    lastName: String,
    email: String, 
    phone: String,
    emailNotification: Bool,
    version: String = LoyaltyAPIVersion.defaultVersion) async throws -> EnrollmentOutputModel
```

## Input Parameters

|Parameter|Type|Description|Required or Optional|
|---------|----|-----------|--------------------|
|`email`|String|Email address of the member being enrolled.|Required|
|`emailNotification`|Boolean|Indicates whether the member wants to receive email notifications (`(true)`) or not (`(false)`).|Required|
|`firstName`|String|First name of the member being enrolled.|Required|
|`lastName`|String|Last name of the member being enrolled.|Required|
|`membershipNumber`|String|Membership number of the member being enrolled.|Required|
|`phone`|String|Phone number of the member being enrolled.|Required|
|`version`|String|Version of the API. The request body is available in version 55.0 and later.|Optional|

## Return Value

An EnrollmentOutputModel instance of type:


```java
public struct EnrollmentOutputModel : Codable

```

## Sample Output


```java
{
    "contactId": "0034x00001JdPg6",
    "loyaltyProgramMemberId": "0lM4x000000LOrM",
    "loyaltyProgramName": "NTO Insider",
    "membershipNumber": "Member2",
    "transactionJournals": [
        {
            "activityDate": "2022-01-01T08:00:00.000Z",
            "journalSubType": "Member Enrollment",
            "journalType": "Accrual",
            "loyaltyProgram": "NTO Insider",
            "loyaltyProgramMember": "Member2",
            "referredMember": null,
            "status": "Pending",
            "transactionJournalId": "0lV4x000000CcBF"
        }
    ]
}
```

## Output Parameters

|Parameter|Type|Description|
|---------|----|-----------|
|`activityDate`|String|The date and time of when transaction journal is created.|
|`contactId`|String|The ID of the loyalty program member’s person account.|
|`journalSubType`|String|The journal subtype of the transaction journal.|
|`journalType`|String|The journal type of the transaction journal.|
|`loyaltyProgram`|String|The loyalty program related with the transaction journal.|
|`loyaltyProgramMember`|String|The membership number of the loyalty program related to the transaction journal.|
|`loyaltyProgramMemberId`|String|The ID of the loyalty program member record created for the member.|
|`loyaltyProgramName`|String|The name of the loyalty program into which the member is enrolled.|
|`membershipNumber`|String|The membership number of the enrolled member.|
|`referredMember`|String|The membership number of the loyalty program member who has been referred by the member.|
|`status`|String|The status of the transaction journal.|
|`transactionJournalId`|String|The ID of the transaction journal that is created.|

