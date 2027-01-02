---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 58732ec3ffdb083ba1de792717c4fda6402f4d8ad66f8b838b221fc91ab6e7bb
title: LoyaltyClient
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/mobile-sdk-android-forceclient.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-android-forceclient.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfa8141feaca086094765ed1f548f8ef5ff6b2b89448702c1c6bc65ef6df5530
products:
  - Loyalty Management
---

# LoyaltyClient

Create authentication network requests by using the `LoyaltyClient` class. `LoyaltyClient` uses `ForceAuthenticator`, which is an interface that defines the methods to handle access tokens in the Salesforce API. `LoyaltyClient` creates a retrofit instance to invoke Force APIs.

|Required Editions|
|-----------------|
|Available in: all editions that have Loyalty Management enabled|

Use this signature to define the `LoyaltyClient` class.


```kotlin
public final class LoyaltyClient
extends NetworkClient
```

## getNetworkClient Method

Gives an implementation of the `retrofit` interface using an instance of `retrofit`.


```java
LoyaltyApiInterface getNetworkClient()
```

