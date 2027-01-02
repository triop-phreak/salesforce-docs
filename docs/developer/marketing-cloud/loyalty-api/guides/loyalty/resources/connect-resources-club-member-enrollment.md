---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb82fcd8a291d203d624e7f293fb63f54826882f6c0655cb047b9b5c3ad8d430
title: Club Member Enrollment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/resources/connect-resources-club-member-enrollment.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-club-member-enrollment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b22a86b4d1eec8c191caf244ea76d7d816fddc9ec8ef881e78ab39141693261c
products:
  - Loyalty Management
---

# Club Member Enrollment

Enroll members in a club and manage their details, including membership numbers, renewal periods, and end dates.

## Resource


```nolang
loyalty-programs/{programName}/clubs/{clubName}/member-enrollment
```

## Resource Example


```nolang
loyalty-programs/SampleProgramName/clubs/SampleClubName/member-enrollment
```

## Available Version

64.0

## HTTP Methods

POST

## URI Parameters

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`programName`|Integer|Name of the loyalty program.|Required|64.0|
|clubName|Integer|Name of the club.|Required|64.0|

## Request Body for POST


```nolang
Enroll an Existing Loyalty Program Member

 
{
    "enrollmentDate": "2025-03-10T00:00:00",
    "clubMembershipNumber": "NAME1",
    "loyaltyMembershipNumber":"ARC0001",
    "memberStatus": "Active",
    "membershipEndDate": "2025-03-25T00:00:00"
}


Enroll an Existing Contact (Person Account is Not needed)

{
    "enrollmentDate": "2025-03-10T00:00:00",
    "clubMembershipNumber": "NAME2",
    "contactId":"003xx000004WhFrAAK",
    "memberStatus": "Active",
    "membershipEndDate": "2025-03-25T00:00:00"
}


Enroll a New Person (Person Account is Not needed)
 
{
    "enrollmentDate": "2025-03-10T00:00:00",
    "clubMembershipNumber": "NAME3",
    "associatedContactDetails": {
        "firstName": "Name3",
        "lastName": "Name3",
        "email": "Name3@email.com",
        "allowDuplicateRecords": "false"
    },
    "memberStatus": "Active",
    "membershipEndDate": "2025-03-25T00:00:00"
}


Enroll an Existing Account

{
    "enrollmentDate": "2025-03-10T00:00:00",
    "clubMembershipNumber": "NAME4",
    "accountId":"001xx000003GYiBAAW",
    "memberStatus": "Active",
    "membershipEndDate": "2025-03-25T00:00:00"
}


Enroll a New Account (Person Account is Not needed)
 
{
    "enrollmentDate": "2025-03-10T00:00:00",
    "clubMembershipNumber": "NAME5",
    "associatedAccountDetails": {
        "name": "NAME5",
        "phone": "0123456789",
        "website": "www.name5.com",
        "allowDuplicateRecords": "false"
    },
    "memberStatus": "Active",
    "membershipEndDate": "2025-03-25T00:00:00"
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`accountId`|String|The ID of the associated account record.| |64.0|
|`associated​Account​Details`|[Loyalty Account Input](https://developer.salesforce.com/docs/marketing/loyalty-api/requests/connect-requests-loyalty-account-input.md)|The business account details of the member.| |64.0|
|`associated​Contact​Details`|[Loyalty Contact Input](https://developer.salesforce.com/docs/marketing/loyalty-api/requests/connect-requests-loyalty-contact-input.md)|The contact associated with the club member.| |64.0|
|`club​Membership​Number`|String|The membership number of the club member.| |64.0|
|`contact​Id`|String|The contact details of the member.| |64.0|
|`enrollment​Date`|String|The date on which a member is enrolled into the club.| |64.0|
|`loyalty​Membership​Number`|String|The membership number of the loyalty program member.| |64.0|
|`member​Status`|String|The status of the club member.| |64.0|
|`membership​By`|String|Member enrolled based on.| |64.0|
|`membership​EndDate`|String|The end date of the club membership.| |64.0|

## Response Body for POST

[Club Member Enrollment Details](https://developer.salesforce.com/docs/marketing/loyalty-api/responses/connect-response-club-member-enrollment-detail.md)

