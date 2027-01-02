---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f89b25855ebde13e8de3838ddeb37242762efbaca45d52bb7e060953e7ad5dca
title: Game Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-game-details.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-game-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 838e610a03e67b02cdd86126d6d4f89fc7019e39f8bea5c7ca860ce3d9a8f3ef
products:
  - Loyalty Management
---

# Game Details

Output representation of the details of a game definition.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`description`|String|Description of the game.|Small, 60.0|60.0|
|`endDate`|String|Date until which participants are eligible to play the game.|Small, 60.0|60.0|
|`gameRewards`|[Game Rewards List](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-game-rewards-list.md) []|List of possible rewards for a game.|Small, 60.0|60.0|
|`name`|String|Name of the game definition.|Small, 60.0|60.0|
|`participantGameRewards`|[Participant Game Rewards List](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-participant-game-rewards-list.md)[]|List of participant game reward records that contain the details of the game reward the participant has won for each game play, or can win after playing the game.|Small, 60.0|60.0|
|`startDate`|String|Date from which participants are eligible to play the game.|Small, 60.0|60.0|
|`timeoutDuration`|Integer|Duration of the game in seconds before the game session times out.|Small, 60.0|60.0|
|`type`|String|Type of the game. Possible values are `Scratchcard` or `SpintheWheel`.|Small, 60.0|60.0|

