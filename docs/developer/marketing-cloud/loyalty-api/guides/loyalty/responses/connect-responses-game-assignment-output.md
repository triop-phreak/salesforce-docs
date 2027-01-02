---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 705748c77efdbb47424703810c3ab4f8d3bba25ee3ecab8ff67fe41d1378c042
title: Game Assignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-game-assignment-output.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-game-assignment-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 984e53afa79bb658fe79de420005c8bf5560d06fa02bdd416fe32345d9156104
products:
  - Loyalty Management
---

# Game Assignment

Output representation of the details of a game assigned to a member.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`gameParticipantId`|String|ID of the associated game participant.|Small, 60.0|60.0|
|`gameParticipantRewardId`|String|The ID of the game participant reward record that stores the details of the reward that the member receives after they play the game. The record is associated with the source transaction journal and the record that issues the reward to the participant.|Small, 60.0|60.0|
|`gameDefinitionName`|String|Name of the assigned game definition.|Small, 60.0|60.0|
|`gameExpirationDate`|String|Date until which the assigned game is valid.|Small, 60.0|60.0|
|`reason`|String|Reason the game was assigned to the member.|Small, 60.0|60.0|

