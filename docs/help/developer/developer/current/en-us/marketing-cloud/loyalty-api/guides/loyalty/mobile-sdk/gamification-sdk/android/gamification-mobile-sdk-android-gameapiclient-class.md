---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4481424a1cccadda17d9a2e10e0db87f0d08e11cd42f7d08cdaf83c789563b3b
title: GameAPIClient
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/gamification-sdk/android/gamification-mobile-sdk-android-gameapiclient-class.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/gamification-mobile-sdk-android-gameapiclient-class.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d2cbf26f1c48cbadffb2c841973e5609f12374622721d68a2595c94f3fd2210b
products:
  - Loyalty Management
---

# GameAPIClient

The `GameAPIClient` class creates a retrofit instance to invoke REST APIs.

This class extends the `NetworkClient` abstract class.

Use this constructor to initialize the `GameAPIClient` class.


```kotlin
class GameAPIClient constructor(auth: GameAuthenticator, instanceUrl: String) :
    NetworkClient(auth, instanceUrl)
```

|Parameter|Type|Description|Required or Optional|
|---------|----|-----------|--------------------|
|`auth`|GameAuthenticator|An instance of the `GameAuthenticator` interface.|Required|
|`instanceUrl`|String|The URL of your Salesforce org.|Required|

## Methods

## getOkHttpClientBuilder

Retrieve an instance of `OkHttpClient`.


```kotlin
final OkHttpClient getOkHttpClientBuilder()
```

## getNetworkClient

Override the `getNetworkClient` method of the `NetworkClient` abstract class to get an instance of `GameAPIInterface`.


```kotlin
final GameAPIInterface getNetworkClient()
```

