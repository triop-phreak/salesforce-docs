---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6defc624a350f75ca5899a5aed23396c9d5fdfa9acef0b01f8289f698ee3f436
title: Member Engagement Trail Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/connect-response-get-member-engagement-trail.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-response-get-member-engagement-trail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ad6fd624ec46633a0fe703d0b7697e442fc3abe97f9a3eecce788b30490cdf1
products:
  - Loyalty Management
---

# Member Engagement Trail Output

Output representation of member engagement trail API.

## Sample Response

The field `remainingResetCount` and `totalResetCount` may show null if the set limit is 1.


```nolang
{
  "memberEngagementAttributeOutputRepresentations": [
    {
      "attributeStatus": "Active",
      "currentValue": null,
      "defaultValue": "0",
      "description": null,
      "endDate": "2025-01-31",
      "name": "Book A Cab",
      "startDate": "2024-11-01",
      "targetValue": "2.0"
    },
    {
      "attributeStatus": "Active",
      "currentValue": null,
      "defaultValue": "0",
      "description": null,
      "endDate": "2025-01-31",
      "name": "Book A Hotel Room",
      "startDate": "2024-11-01",
      "targetValue": "1.0"
    },
    {
      "attributeStatus": "Active",
      "currentValue": null,
      "defaultValue": "0",
      "description": null,
      "endDate": "2025-01-31",
      "name": "Book A Flight",
      "startDate": "2024-11-01",
      "targetValue": "1.0"
    }
  ],
  "message": null,
  "promotionName": "Engagement Trail",
  "remainingResetCount": null,
  "rewards": [
    {
      "badgeReward": [],
      "pointsRewards": [
        {
          "currencyName": "Reward Points",
          "points": 200
        },
        {
          "currencyName": "Tier Points",
          "points": 100
        }
      ],
      "voucherRewards": []
    }
  ],
  "status": true,
  "totalResetCount": null
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`status`|Boolean|Indicates whether the request succeeded (true) or failed (false).|Small, 62.0|62.0|
|`message`|String|The message explaining why the request failed.|Small, 62.0|62.0|
|`engagementAttribute`| |Indicates the event that is tracked for a member.|Small, 62.0|62.0|
|`totalResetCount`|Integer|The maximum number of times a member can complete the engagement trail and earn rewards.|Small, 62.0|62.0|
|`remainingResetCount`|Integer|The number of times a member can still complete the engagement trail and earn rewards.|Small, 62.0|62.0|

