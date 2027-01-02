---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d05a95a706d06039ba7a289377d0d27966e7708f9720c5f6fd4dc829c3ab870c
title: GameAuthenticator
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/gamification-sdk/android/gamification-mobile-sdk-android-gameauthenticator-interface.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/gamification-mobile-sdk-android-gameauthenticator-interface.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 63943da671cd5caaf4ad21a9e8a2e4fccf1f8bf7138c10348f9d53d733bf56e7
products:
  - Loyalty Management
---

# GameAuthenticator

The `GameAuthenticator` interface defines the necessary methods for handling access tokens in the Salesforce API.

## Methods

## getAccessToken()

Returns a valid access token as a string if available, otherwise null.


```kotlin
final String getAccessToken()
```

## grantAccessToken

Returns a refreshed or newly granted access token as a string.


```kotlin
final String grantAccessToken()
```

