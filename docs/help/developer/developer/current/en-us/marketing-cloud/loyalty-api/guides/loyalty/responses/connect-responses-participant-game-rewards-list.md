---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c2b55ac4e6ac66ec994139afee412f43aed59405b995d3908ced875218b43ca
title: Participant Game Rewards List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-participant-game-rewards-list.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-participant-game-rewards-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 520e77f630db4903a24f69fda266167eb9c17f617c9e5e20e272a6627fd885b5
products:
  - Loyalty Management
---

# Participant Game Rewards List

Output representation of the participant game reward object.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`expirationDate`|String|Date until which the game reward is valid.|Small, 60.0|60.0|
|`gameParticipantRewardId`|String|ID of the participant game reward object.|Small, 60.0|60.0|
|`gameRewardId`|String|ID of the game reward won. This field is null for a game yet to be played.|Small, 60.0|60.0|
|`issuedRewardReference`|String|Voucher ID, or the transaction journal ID associated with the voucher, or the loyalty points rewarded to the participant. This field is null for a game yet to be played.|Small, 60.0|60.0|
|`sourceActivity`|String|ID of the promotion, or the transaction journal that is associated with the activity because of which the participant was eligible to play the game. Examples of source activities include purchasing a product, and reviewing on social media. This field is null for a game yet to be played.|Small, 60.0|60.0|
|`status`|String|Status of the reward. Possible values are `Expired`, `NoReward`, `Rewarded`, or `YetToReward`.|Small, 60.0|60.0|

