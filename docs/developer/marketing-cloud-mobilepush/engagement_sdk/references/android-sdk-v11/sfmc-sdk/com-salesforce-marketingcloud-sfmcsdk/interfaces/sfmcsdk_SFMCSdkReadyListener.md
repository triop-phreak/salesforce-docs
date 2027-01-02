---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3544eb2d0a26cde0703e5f2847c4105e2fb64d3fe7898b915c7e626120003f9
title: SFMCSdkReadyListener
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/sfmc-sdk/com-salesforce-marketingcloud-sfmcsdk/interfaces/sfmcsdk_SFMCSdkReadyListener.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/sfmcsdk_SFMCSdkReadyListener.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f3fe1060831dd39c4ccbf2e2b96c3f70753a71ff366e106debcd4bcafe3b894
products:
  - Marketing Cloud Engagement
---
# SFMCSdkReadyListener

**Package:** `com.salesforce.marketingcloud.sfmcsdk`

**Platform:** androidJvm

**SDK Version:** 11.0.0

---

## Overview

```kotlin
fun interface SFMCSdkReadyListener
```

A functional interface that provides a valid `SFMCSdk` instance when the SDK initialization is complete.

### Behavior

- If SDK initialization has already completed, the listener is notified immediately
- If `SFMCSdk.configure` has not been called or is currently executing, the listener is called upon completion
- **Important:** If `SFMCSdk.configure` completes with `InitializationStatus.FAILURE`, the listener will **not** be invoked and all registered listeners are cleared

---

## Functions

### ready

```kotlin
abstract fun ready(sdk: SFMCSdk)
```

Called when the SDK is ready to use.

**Parameters:**

- `sdk` - A valid instance of `SFMCSdk`
