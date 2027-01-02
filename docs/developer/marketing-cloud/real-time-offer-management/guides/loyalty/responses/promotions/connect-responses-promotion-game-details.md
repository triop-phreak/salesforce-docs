---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c63b4dd0d698fca010e4832da0cc1fcac907bed8174807f7250a34815817d2b4
title: Game Details (Promotion)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/responses/promotions/connect-responses-promotion-game-details.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-promotion-game-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 341f8831c984b6096be643365d03dbaa1c4a94b47a217263e34cf5d6db623fea
products:
  - Marketing
---

# Game Details (Promotion)

The details of the game that's assigned to the customer.

## JSON example

This example shows a sample response.


```nolang

      "gamesAssignedList": [
        {
          "gameDefinitionName": "SpintheWheelGame",
          "gameExpirationDate": "2025-10-10T00:00:00.000Z",
          "gameParticipantRewardId": "3PRSB0000004LFZ"
         }
       ]

```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`game​DefinitionName`|String|Name of the game that's assigned to a customer.|Big, 65.0|65.0|
|`game​ExpirationDate`|String|Date on which the game expires for the customer.|Big, 65.0|65.0|
|`gameParticipant​RewardId`|String|The ID of the game participant reward record that stores the details of the reward that the customer receives after they play the game.|Big, 65.0|65.0|

