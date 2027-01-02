---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 025bae089679179a11766f1df3cd3f135102de6824fecc208b825a96e9e48a4b
title: Game Reward Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-game-reward-details.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-game-reward-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9039cfe8b9cc2209e31374408260ad4db54c3987a1c7c613c951545f1008b527
products:
  - Loyalty Management
---

# Game Reward Details

Output representation of the details of the game reward that a participant has won.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`color`|String|Color of the segment in the Spin the Wheel game that represents the game reward.|Small, 60.0|60.0|
|`description`|String|Description of the game reward.|Small, 60.0|60.0|
|`gameRewardId`|String|ID of the game reward won by the participant.|Small, 60.0|60.0|
|`imageUrl`|String|Image URL of the segment in the Spin the Wheel game that represents the game reward.|Small, 60.0|60.0|
|`issuedRewardReference`|String|Voucher ID, or the transaction journal ID associated with the voucher, or the loyalty points rewarded to the participant.|Small, 60.0|60.0|
|`name`|String|Name of the game reward.|Small, 60.0|60.0|
|`rewardType`|String|Type of the game reward. Possible values are `CustomReward`, `LoyaltyPoints`, `NoReward`, `Raffle`, or `Voucher`.|Small, 60.0|60.0|
|`rewardValue`|String|Value of the voucher, or the number of points to credit as a game reward to participants.|Small, 60.0|60.0|

