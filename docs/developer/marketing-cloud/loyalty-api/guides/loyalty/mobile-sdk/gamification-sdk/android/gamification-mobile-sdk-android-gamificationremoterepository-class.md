---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f56108e28d4795ccb2748cfef0abbd96b871d66b266375c76abd27790553cab
title: GamificationRemoteRepository
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/gamification-sdk/android/gamification-mobile-sdk-android-gamificationremoterepository-class.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/gamification-mobile-sdk-android-gamificationremoterepository-class.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85cc981c4271a70d0f1f5ab1cb585759bfbc2b4df474307b3f727d335d4273ea
products:
  - Loyalty Management
---

# GamificationRemoteRepository

The `GamificationRemoteRepository` class invokes and manages gamification-related REST API requests. Use this class to interact with the Salesforce gamification APIs and retrieve member games, and play a game.

The Gamification Mobile Android SDK requires a valid access token to interact with the Salesforce gamification APIs. To provide a valid access token, implement the `GameAuthenticator` interface in your `GamificationRemoteRepository` class at the time of initialization. This class manages authentication using the provided instance of `GameAuthenticator`.

Use this constructor to initialize the `GamificationRemoteRepository` class.


```kotlin
class GamificationRemoteRepository constructor(
    auth: GameAuthenticator,
    instanceUrl: String,
    gameClient: NetworkClient
)
```

|Parameter|Type|Description|Required or Optional|
|---------|----|-----------|--------------------|
|`auth`|GameAuthenticator|An instance of the `GameAuthenticator` interface.|Required|
|`instanceUrl`|String|The URL of your Salesforce org.|Required|
|`gameClient`|NetworkClient|An instance of the `GameAPIClient` class.|Required|

## Methods

## getGames

Retrieve games for the specified participant ID.


```kotlin
final Result<Games> getGames(String participantId, String gameParticipantRewardId, Boolean mockResponse)
```

|Parameter|Type|Description|Required or Optional|
|---------|----|-----------|--------------------|
|`participantId`|String|The ID of a loyalty program member, an account, or a contact whose eligible games are to be retrieved.|Required|
|`gameParticipantRewardId`|String|The ID of the participant's game reward associated with the game whose details are to be fetched.|Optional|
|`mockResponse`|Boolean|Indicates whether to include a sample response (`true`) or not (`false`).|Optional|

## getGameReward

Retrieve the details of the reward that’s provided to a participant after the game play.


```kotlin
final Result<GameRewardResponse> getGameReward(String gameParticipantRewardId, Boolean mockResponse)
```

|Parameter|Type|Description|Required or Optional|
|---------|----|-----------|--------------------|
|`gameParticipantRewardId`|String|The ID of the participant's game reward won by the participant whose details are to be fetched.|Required|
|`mockResponse`|Boolean|Indicates whether to include a sample response (`true`) or not (`false`).|Optional|

