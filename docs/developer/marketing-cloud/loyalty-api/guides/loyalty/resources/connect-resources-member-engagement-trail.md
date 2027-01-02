---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3999bacd22d91aae8d1cb5a40bbf6d57664f91ed68213b546bbd9a4112d8d948
title: Member Engagement Trail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/resources/connect-resources-member-engagement-trail.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-member-engagement-trail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d0d992de8eca029f43ad603a0f6e59449a685d49ac2d3a7fd7c2aebb5d423d2
products:
  - Loyalty Management
---

# Member Engagement Trail

Fetches current and target values of the milestones defined in an engagement trail and the rewards received after achieving milestones.

## Resource


```nolang
/services/data/vXX.X/loyalty/programs/${programName}/members/${membershipNumber}/engagement-trail?$promotionId={promotionId}
```

## Examples


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/vXX.X
/loyalty/programs/${programName}/members/${membershipNumber}/engagement-trail?$promotionId={promotionId}
```


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/vXX.X
/loyalty/programs/${programName}/members/${membershipNumber}/engagement-trail?$promotionId={promotionId}
```

## Available Version

63.0

## Requires Chatter

No

## HTTP Methods

GET

## Query Parameters

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`promotionId`|String|The ID of the promotion.|Required|63.0|

## Path Parameters

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`programName`|String|Name of the loyalty program.|Required|63.0|
|`membershipNumber`|String|The membership number of the loyalty program member.|Required|63.0|

## Response Body

[Member Engagement Trail Output](https://developer.salesforce.com/docs/marketing/loyalty-api/connect-response-get-member-engagement-trail.md)

