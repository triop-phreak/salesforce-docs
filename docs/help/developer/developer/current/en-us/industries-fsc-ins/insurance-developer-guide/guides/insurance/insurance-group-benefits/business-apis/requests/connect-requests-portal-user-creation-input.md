---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf9175e4a8f6fe6006cf34555426f0f147c80a7ab6acfe1b30a5bf530aa73ad3
title: Portal User Creation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-portal-user-creation-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-portal-user-creation-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f40eecbd31f4e11c66be1905b12d45423b80b3b8f5b754c0b3db254fefc0dee
products:
  - Insurance
---

# Portal User Creation Input

Input representation for the details to create a portal user.

## JSON Example


```nolang
{
    "profileId": "00e123AbcDefGhiJkl",
    "emailEncodingKey": "ISO-8859-1",
    "languageLocaleKey": "en_US",
    "localeSidKey": "en_US",
    "timeZoneSidKey": "Atlanta"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`emailEncodingKey`|String|Email encoding for the user, such as UTF-8 or ISO-8859-1.|Optional|65.0|
|`languageLocaleKey`|String|Language for the user, such as en_US for U.S. English.|Optional|65.0|
|`localeSidKey`|String|Locale for the user, which affects the format of dates, times, and numbers.|Optional|65.0|
|`profileId`|String|ID of the profile to assign to the new portal user.|Required|65.0|
|`timeZoneSidKey`|String|Time zone for the user, such as America or Los_Angeles.|Optional|65.0|

