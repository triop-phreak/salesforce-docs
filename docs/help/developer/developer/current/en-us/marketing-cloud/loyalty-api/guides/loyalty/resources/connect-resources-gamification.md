---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4db036b1b764c1bcece2b83b6a0f5359a8ab9a417c83832b92f073030fb7c4c8
title: Games
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/resources/connect-resources-gamification.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-gamification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57ef66fb6ab6de7067e84e012ea2a2540cd3d156637d80f64540b3f9ebf922e6
products:
  - Loyalty Management
---

# Games

Get a list of eligible, expired, and played games, such as Spin the Wheel, or Scratch card, for a loyalty program member, an account, or a contact.

## Resource


```nolang
/game/participant/${participantId}/games
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/game/participant/0lMRM0000004FHX2A2/games
```


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/game/participant/0lMRM0000004FHX2A2/games?definitionId=3GDxx0000004CAeGAM
```


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/game/participant/0lMRM0000004FHX2A2/games?gameParticipantRewardId=3PRSB0000000hjJ4AQ
```

## Available Version

60.0

## HTTP Methods

GET

## Query Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`definitionId`|String|ID of the game definition associated with the game whose details are to be fetched.|Optional|60.0|
|`gameParticipantRewardId`|String|ID of the participant's game reward associated with the game whose details are to be fetched.|Optional|60.0|

## Response Body for GET

[Games List](https://developer.salesforce.com/docs/marketing/loyalty-api/responses/connect-responses-games-list.md)

