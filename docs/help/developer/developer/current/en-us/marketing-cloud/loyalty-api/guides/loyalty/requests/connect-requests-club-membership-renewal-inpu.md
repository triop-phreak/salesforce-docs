---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c195bfbe01a58b1c9438018617e671e07ca07d40e27c52d841f578406580430
title: Club Membership Renewal Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/requests/connect-requests-club-membership-renewal-inpu.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-requests-club-membership-renewal-inpu.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33dcba905d8dca8e2f11d373bd984d64c36f07da209d19f0357343a3778fb915
products:
  - Loyalty Management
---

# Club Membership Renewal Input

The input representation for club membership renewal.

## JSON example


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

## Properties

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

