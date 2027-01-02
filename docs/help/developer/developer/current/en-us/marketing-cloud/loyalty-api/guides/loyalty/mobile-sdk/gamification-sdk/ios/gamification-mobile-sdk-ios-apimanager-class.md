---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae7ceaf7797a281a04bcaa22fad09c3d5bc4947d6996e7b58ba639be05ed5138
title: APIManager
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/gamification-sdk/ios/gamification-mobile-sdk-ios-apimanager-class.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/gamification-mobile-sdk-ios-apimanager-class.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bbf6e9a8170f785f5268c032e5ddd96538f0f2489d0b9511e35ff0735c176c69
products:
  - Loyalty Management
---

# APIManager

The `APIManager` class manages requests related to gamification, and invokes the gamification REST APIs. Use this class to interact with the Salesforce gamification APIs and retrieve member games, and game rewards.

The Gamification Mobile iOS SDK requires a valid access token to interact with the Salesforce gamification APIs. To provide a valid access token, pass an instance of `GamificationForceAuthenticator` protocol in your `APIManager` class at the time of initialization. The `APIManager` class manages authentication using the provided instance of `GamificationForceAuthenticator`.

Use this initializer to initialize the `GamificationRemoteRepository` class.


```kotlin
public init(auth: GamificationForceAuthenticator, instanceURL: String, forceClient: GamificationForceClient) {
        self.auth = auth
        self.instanceURL = instanceURL
        self.forceClient = forceClient
    }
```

|Parameter|Type|Description|
|---------|----|-----------|
|`auth`|GamificationForceAuthenticator|An instance of the `GamificationForceAuthenticator` protocol.|
|`instanceUrl`|String|The URL of your Salesforce org.|
|`forceClient`|GamificationForceClient|An instance of the `GamificationForceClient` class.|

## Methods

## getGames

Retrieve games for the specified participant ID. This method returns an instance of the `GameModel` object.


```kotlin
public func getGames(
           participantId: String,
           version: String = APIVersion.defaultVersion,
           devMode: Bool = false,
           mockFileName: String = "GetGames_Success"
       ) async throws -> GameModel
```

|Parameter|Type|Description|
|---------|----|-----------|
|`participantId`|String|The ID of a loyalty program member, an account, or a contact whose eligible games are to be retrieved.|
|`version`|String|The API version.|
|`mockFileName`|String|The name of the file that has the sample response.|
|`devMode`|Boolean|Indicates whether the method is run in the developer mode (`true`) or not (`false`).|

## getGameReward

Retrieve the details of the reward that’s provided to a participant after the game play. This method returns an instance of the `PlayGameModel` object.


```kotlin
public func playGame(
           gameParticipantRewardId: String,
           version: String = APIVersion.defaultVersion,
           devMode: Bool = false,
           mockFileName: String = "PlayGame_Success"
       ) async throws -> PlayGameModel
```

|Parameter|Type|Description|
|---------|----|-----------|
|`gameParticipantRewardId`|String|The ID of the participant's game reward won by the participant whose details are to be fetched.|
|`version`|String|The API version.|
|`mockFileName`|String|The name of the file that has the sample response.|
|`devMode`|Boolean|Indicates whether the method is run in the developer mode (`true`) or not (`false`).|

