---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fed7c24f4987d7591f24a739fb29bc80ab42595df937f5b9eb270ec058608b24
title: GamificationForceClient
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/gamification-sdk/ios/gamification-mobile-sdk-ios-gamificationforceclient-class.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/gamification-mobile-sdk-ios-gamificationforceclient-class.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cdebbb6959739af36f17fba5e8e63ec5af5b96dde407a1344dc3ecd9b2d62f7a
products:
  - Loyalty Management
---

# GamificationForceClient

The `GamificationForceClient` class handles network requests using the `GamificationForceAuthenticator` protocol.

This class uses a `NetworkManager` instance to handle network requests and data processing.

Use this initializer to initialize the `GamificationForceClient` class.


```kotlin
public init(auth: GamificationForceAuthenticator, forceNetworkManager: NetworkManagerProtocol = NetworkManager.shared)
```

|Parameter|Type|Description|
|---------|----|-----------|
|`auth`|GamificationForceAuthenticator|An instance of the `GamificationForceAuthenticator` protocol.|
|`forceNetworkManager`|NetworkManagerProtocol|A `NetworkManager` instance.|

## Methods

## fetchLocalJson

Returns a decoded JSON response result from the given local JSON file.


```kotlin
public func fetchLocalJson<T: Decodable>(type: T.Type, file: String, bundle: Bundle = Bundle.publicModule)
```

|Parameter|Type|Description|
|---------|----|-----------|
|`type`|T.Type|The model to be used by the JSON decoder.|
|`file`|String|The file name of a local JSON file.|
|`bundle`|Bundle|The app bundle name.|

## fetch

Returns a decoded JSON response result.


```kotlin
public func fetch<T: Decodable>(type: T.Type, with request: URLRequest, urlSession: URLSession = .shared)
```

|Parameter|Type|Description|
|---------|----|-----------|
|`type`|T.Type|The model to be used by the JSON decoder.|
|`request`|URLRequest|The URL request to be executed by the URL session.|
|`urlSession`|URLSession|An instance of `URLSession` to execute the request.|

