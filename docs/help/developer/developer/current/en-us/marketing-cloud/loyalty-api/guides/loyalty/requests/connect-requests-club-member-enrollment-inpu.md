---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80ee861102b399c2c896b624e53f8b32001d1b45d810825d942cad94802e082e
title: Club Member Enrollment Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/requests/connect-requests-club-member-enrollment-inpu.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-requests-club-member-enrollment-inpu.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c188b49be011200f956adcd146bd2faf583bdccc90ebbb8b3a7bf9bcf8e069d7
products:
  - Loyalty Management
---

# Club Member Enrollment Input

The input representation to enroll a club member.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`accountId`|String|The ID of the associated account record.| |64.0|
|`associated​Account​Details`|[Loyalty Account Input](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-requests-loyalty-account-input.md)|The business account details of the member.| |64.0|
|`associated​Contact​Details`|[Loyalty Contact Input](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-requests-loyalty-contact-input.md)|The contact associated with the club member.| |64.0|
|`club​Membership​Number`|String|The membership number of the club member.| |64.0|
|`contact​Id`|String|The contact details of the member.| |64.0|
|`enrollment​Date`|String|The date on which a member is enrolled into the club.| |64.0|
|`loyalty​Membership​Number`|String|The membership number of the loyalty program member.| |64.0|
|`member​Status`|String|The status of the club member.| |64.0|
|`membership​By`|String|Member enrolled based on.| |64.0|
|`membership​EndDate`|String|The end date of the club membership.| |64.0|

