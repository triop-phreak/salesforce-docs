---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f77dbdee610095cbd718a9bf71789b6d127415916e67a5592b8a6be98e55f763
title: Game Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-game-result.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-game-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a42cf253d8f14e60fa40dfb99d7ea17c3f4e0a21d4abcef55e764cb25096da3c
products:
  - Loyalty Management
---

# Game Result

Output representation of the game reward that a participant has won.

## JSON example

Here’s an example of a reward won by the participant for the Spin the Wheel game:


```nolang
{
   "errorMessage":null,
   "gameReward":[
      {
         "color":"01CD6C",
         "description":”Loyalty Points”,
         "gameRewardId":"3GRSB0000000Caf4AE",
         "imageUrl":null,
         "issuedRewardReference":"0lVSB000000032j2AA",
         "name":"1000 Reward Points",
         "rewardType":"LoyaltyPoints",
         "rewardValue":"100.0"
      }
   ],
   "status":true
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorMessage`|String|Error message that provides the reason why the details of the participant reward weren’t found.|Small, 60.0|60.0|
|`gameReward`|[Game Reward Details](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-game-reward-details.md) []|Details of the game reward won by the participant.|Small, 60.0|60.0|
|`status`|Boolean|Indicates whether the request succeeded (`true`) or failed (`false`).|Small, 60.0|60.0|

