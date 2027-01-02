---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ce8ffe60bd03093fed9f650639d006d41434a0973a175e8a2d6b7ad1c8ed32a
title: WhenReadyHandler
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/push-feature-module/com-salesforce-marketingcloud-pushfeature/classes/pushfeature_WhenReadyHandler.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/pushfeature_WhenReadyHandler.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a81056f59e99947750ce133fb5136262f23e3ea9d90aedb95152a4dce740ac49
products:
  - Marketing Cloud Engagement
---
# WhenReadyHandler

**Package:** `com.salesforce.marketingcloud.pushfeature`

**Module:** Push Feature Module v2.0.0

## Description

An abstract handler class that manages asynchronous SDK requests by delivering PushFeature instances to registered listeners using Android's Handler mechanism on the appropriate thread.

## Class Signature

```kotlin
abstract class WhenReadyHandler(
    looper: Looper?,
    val listener: WhenReadyListener
)
```

## Constructors

### WhenReadyHandler

```kotlin
constructor(looper: Looper?, listener: WhenReadyListener)
```

Creates a new instance with the specified Looper and listener.

**Parameters:**

- `looper` - The Looper for thread handling (nullable)
- `listener` - The WhenReadyListener to receive callbacks

## Properties

### completed

```kotlin
@Volatile
var completed: Boolean
```

Indicates whether the operation has completed.

### listener

```kotlin
val listener: WhenReadyListener
```

The listener that receives SDK callbacks.

## Methods

### deliverSdk

```kotlin
fun deliverSdk()
```

Delivers the SDK instance to the registered listener.
