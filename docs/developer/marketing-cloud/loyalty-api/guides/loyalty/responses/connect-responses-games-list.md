---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fde8c5e6bb975ce18b6b29c990b1862349ee40d436d3720fde448bc9bd138219
title: Games List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-games-list.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-games-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 63f085c046abae12f917ee0aee5d7d6c0497ef8dd991aa058135a3ad89f7c7c4
products:
  - Loyalty Management
---

# Games List

Output representation of the list of games assigned to a member.

## JSON example

Here’s an example of the details of an eligible Spin the Wheel game assigned to a member, and an already played Scratch Card game.


```nolang
{
   "errorMessage":null,
   "gameDefinitions":[
      {
         "description":"Play Spin The Wheel to get amazing rewards",
         "endDate":"2024-07-31T19:00:00.000Z",
         "gameRewards":[
            {
               "color":"FF5733",
               "description":"Get 10%  Off Voucher",
               "imageUrl":null,
               "name":"10 % Off",
               "rewardType":"Voucher",
               "rewardValue":null
            },
            {
               "color":"000000",
               "description":"Loyalty Points",
               "imageUrl":null,
               "name":"1000 Reward Points",
               "rewardType":"LoyaltyPoints",
               "rewardValue":"100.0"
            },
            {
               "color":"762E2E",
               "description":"Better Luck Next Time",
               "imageUrl":null,
               "name":"No Reward",
               "rewardType":"NoReward",
               "rewardValue":null
            }
         ],
         "participantGameRewards":[
            {
               "expirationDate":"2024-01-04T20:00:00.000Z",
               "gameParticipantRewardId":"3PRSB0000000hjJ4AQ",
               "gameRewardId":null,
               "issuedRewardReference":null,
               "sourceActivity":null,
               "status":"YetToReward"
            }
         ],
         "name":"Spin The Wheel",
         "startDate":"2023-10-01T19:00:00.000Z",
         "timeoutDuration":10,
         "type":"SpintheWheel"
      },
      {
         "description":"Play Scratch card to get amazing rewards",
         "endDate":"2024-07-31T19:00:00.000Z",
         "gameRewards":[
                        {
               "color":"",
               "description":"Get 10%  Off Voucher",
               "imageUrl":null,
               "name":"10 % Off",
               "rewardType":"Voucher",
               "rewardValue":null
            },
            {
               "color":"",
               "description":"Better Luck Next Time",
               "imageUrl":null,
               "name":"No Reward",
               "rewardType":"NoReward",
               "rewardValue":null
            }
         ],
         "participantGameRewards":[
            {
               "expirationDate":"2024-01-04T20:00:00.000Z",
               "gameParticipantRewardId":"2ABSB0000000hjJ3AM",
               "gameRewardId":"2GRSB0000000Caf4AB",
               "issuedRewardReference":"0lVSB000000032j2AA",
               "sourceActivity":"0c85i0000009c6D",
               "status":"Rewarded"
            }
         ],
         "name":"Scratch Card",
         "startDate":"2023-10-01T19:00:00.000Z",
         "timeoutDuration":20,
         "type":"Scratchcard"
      }
   ],
   "status":true
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorMessage`|String|Message that provides the reason why a list of games weren't found for the participant.|Small, 60.0|60.0|
|`gameDefinitions`|[Game Details ](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-game-details.md)[]| |Small, 60.0|60.0|
|`status`|Boolean|Indicates whether the request succeeded (`true`) or failed (`false`).|Small, 60.0|60.0|

List of game definitions associated with the games assigned to the member. A game definition has the details of a game, including:

-   The list of possible rewards for the game.
-   The participant game reward records that contain details of the game reward the participant has won for each game play, or can win after playing the game.

