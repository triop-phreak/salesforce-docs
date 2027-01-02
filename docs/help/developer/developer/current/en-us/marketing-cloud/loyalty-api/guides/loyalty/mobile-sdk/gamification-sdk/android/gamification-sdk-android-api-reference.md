---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99c58f16de10402ca2532131a0084054092493bdd9b500fca8a903c41bc3d05e
title: Gamification Mobile Android SDK API Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/gamification-sdk/android/gamification-sdk-android-api-reference.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/gamification-sdk-android-api-reference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d86414b4d1d007e31fd83aaead8d977901bda53aa6d62c94151a7c4e28b2675
products:
  - Loyalty Management
---

# Gamification Mobile Android SDK API Reference

The Gamification Mobile Android SDK interacts with the Salesforce Gamification APIs, and retrieves games assigned to a loyalty member, and the rewards won by the member after playing the game.

|Required Editions|
|-----------------|
|Available in: all editions that have Loyalty Management enabled|

Interact with the Gamification APIs, including:

|Resource|Description|
|--------|-----------|
|[`/game/participant/${participantId}/games`](https://developer.salesforce.com/docs/resources/connect-resources-gamification.md)|Get games assigned to a participant.|
|[`/game/gameparticipantreward/${GAME_PARTICIPANT_REWARD_ID}/game-reward`](https://developer.salesforce.com/docs/resources/connect-resources-game-result.md)|Get details of the reward won after the member plays the game.|

