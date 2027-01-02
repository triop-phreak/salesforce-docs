---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 24eff2548cf6e33b8a97bab7167b92759f5e60215f8301b17a7e6333a5ed1d08
title: Club Membership Renewal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-club-membership-renewa.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-club-membership-renewa.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d123389d0022626a95a8c767901442f6c70bd435bb595c4af100ecb86321804
products:
  - Loyalty Management
---

# Club Membership Renewal

Represents the output for Club Membership Renewal API.

## JSON example


```nolang
{
    "clubMembershipNumber": "ARC0001",
    "clubMembershipEndDate": "2026-01-01T00:00:00"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`clubMembership​End​Date`|String|The end date of the club membership.|Small, 63.0|63.0|
|`club​Membership​Number`|String|The membership number of the club member.|Small, 63.0|63.0|
|`message`|String|The message explaining why the request failed.|Small, 63.0|63.0|
|`status`|Boolean|Indicates whether the request succeeded (true) or failed (false).|Small, 63.0|63.0|

