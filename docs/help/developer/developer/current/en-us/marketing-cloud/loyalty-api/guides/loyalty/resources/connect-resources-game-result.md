---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3cb08ee5300da3f4056eb6932de2458452a488c2ce12aa2301de0f0c89ac668b
title: Game Reward
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/resources/connect-resources-game-result.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-game-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 91dabc8f1edc37287b5868f24f81cd7bc05261343230338feb5b24b0f6104ad9
products:
  - Loyalty Management
---

# Game Reward

Get the details of the reward that’s provided to a participant after the participant plays a Spin the Wheel, or Scratch Card game.

## Resource


```nolang
/game/gameparticipantreward/${GAME_PARTICIPANT_REWARD_ID}/game-reward
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/game/gameparticipantreward/3PRSB0000000hjJ4AQ/game-reward
```

## Available Version

60.0

## HTTP Methods

GET

## Response Body for GET

[Game Result](https://developer.salesforce.com/docs/marketing/loyalty-api/responses/connect-responses-game-result.md)

