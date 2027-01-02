---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa7f823f7d70aca434ce32d7023a891cf73e2aed0f7b957504c4dc6c9ac12135
title: GamificationForceAuthenticator
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/gamification-sdk/ios/gamification-mobile-sdk-ios-gamificationforceauthenticator-interface.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/gamification-mobile-sdk-ios-gamificationforceauthenticator-interface.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e35eb09e7554739de1b97d87a8a52d1b12281dc435a5879fdc745a9fe37e63d0
products:
  - Loyalty Management
---

# GamificationForceAuthenticator

The `GamificationForceAuthenticator` protocol defines the necessary methods for handling access tokens in the Salesforce API.

## Methods

## getAccessToken()

Returns a valid access token as a string if available, otherwise null.


```kotlin
func getAccessToken()
```

## grantAccessToken

Returns a refreshed or newly granted access token as a string.


```kotlin
func grantAccessToken()
```

