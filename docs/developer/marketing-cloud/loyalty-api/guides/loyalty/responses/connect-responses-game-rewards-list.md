---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23e92708a9d71e04d921ef450de92e6050f4943aee25d954cc3ad28c0ecb0d83
title: Game Rewards List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-game-rewards-list.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-game-rewards-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c9099aa0d8d2b34b038798d1c69dfa406d9ae26b147a4f12639e1c0c704fb95f
products:
  - Loyalty Management
---

# Game Rewards List

Output representation of the details of a possible game reward.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`color`|String|Color of the segment in the Spin the Wheel game that represents the game reward.|Small, 60.0|60.0|
|`description`|String|Description of the game reward.|Small, 60.0|60.0|
|`imageUrl`|String|Image URL of the segment in the Spin the Wheel game that represents the game reward.|Small, 60.0|60.0|
|`name`|String|Name of the game reward.|Small, 60.0|60.0|
|`rewardId`|String|ID of the game reward.|Small, 60.0|60.0|
|`rewardType`|String|Type of the game reward. Possible values are `CustomReward`, `LoyaltyPoints`, `NoReward`, `Raffle`, or `Voucher`.|Small, 60.0|60.0|
|`rewardValue`|String|Value of the voucher, or the number of points to credit as a game reward to participants.|Small, 60.0|60.0|

