---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7299a19fb752cdaee0ba94468ff24ad956312f087c2981830bd42289d4254ad
title: Club Membership Renewal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/resources/connect-resources-club-membership-renewal.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-club-membership-renewal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31972bc22dcb605af253ea4a49176c92549801f6bb98ca0a409c18fb1c36f3cf
products:
  - Loyalty Management
---

# Club Membership Renewal

Renew the membership of club members and manage their membership details such as membership numbers, renewal periods, and end dates.

## Resource


```nolang
/loyalty-programs/${loyaltyProgramName}/clubs/${clubName}/membership-renewal
```

## Resource Example


```nolang
/loyalty-programs/SampleLoyaltyProgramName/clubs/SampleClubName/membership-renewal
```

## Available Version

64.0

## HTTP Methods

POST

## URI Parameters

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`programName`|Integer|Name of the loyalty program. In case of an Independent Club, use the value Club Program.|Required|64.0|
|clubName|Integer|Name of the club.|Required|64.0|

## Request Body for POST

**JSON Example**


```nolang
{
    "clubMembershipNumber": "ARC0001",
    "renewalPeriodType":"months",
    "renewalPeriod":"3",
    "notes":"",
    "externalIdentifier":"",
    "OrderItemId" : ""
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`club​Membership​EndDate`|String|The end date of the club membership.| |64.0|
|`club​Membership​Number`|String|The membership number of the club member.| |64.0|
|`external​Identifier`|String|The external identifier of the club member.| |64.0|
|`loyalty​Membership​Number`|String|The membership number of the loyalty program member.| |64.0|
|`notes`|String|Additional information about the club membership renewal.| |64.0|
|`order​ItemId`|String|The order associated with the club membership. This field is a relationship field.| |64.0|
|`renewal​Period`|Integer|The specific time period during which a club membership can be renewed.| |64.0|
|`renewal​Period​Type`|String|The unit of time used to measure the renewal period for a club membership. For example, Days , Months, or Years.| |64.0|

## Response Body for POST

[Club Membership Renewal](https://developer.salesforce.com/docs/marketing/loyalty-api/responses/connect-responses-club-membership-renewa.md)

