---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f24cef862c3ca2ac3e7a44a14874b5d639248dc67d2de5d988d2ec0b0d36fa9
title: Club Member Profile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/resources/connect-resources-club-member-profile.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-club-member-profile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd7ca16d1cd7b977c12a870ac4cd0d9126589725060f57aef06cc3c3e3ed3bc9
products:
  - Loyalty Management
---

# Club Member Profile

Get the profile details of a club member such as membership number, contact ID, and loyalty program name.

## Resource


```nolang
/club/members
```

## Resource Example


```nolang
/club/members?clubName=NAME5&programName=SampleProgram
```

## Available Version

64.0

## HTTP Methods

GET

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`club​Membership​Number`|String|The membership number of the club member.| |64.0|
|`club​Name`|String|The name of the club.| |64.0|
|`contact​Id`|String|The contact ID of the member.| |64.0|
|`loyalty​Membership​Number`|String|The membership number of the loyalty program member.| |64.0|
|`program​Name`|String|The name of the loyalty program.| |64.0|

## Response Body for GET

[Club Member Details](https://developer.salesforce.com/docs/marketing/loyalty-api/responses/connect-responses-club-member-detail.md)

