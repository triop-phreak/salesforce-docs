---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b1034c238933180c18c6a720c78265bb4647ab3ba7ebb9cce2e9a2c690da35c
title: WhenReadyListener
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/push-feature-module/com-salesforce-marketingcloud-pushfeature/interfaces/pushfeature_WhenReadyListener.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/pushfeature_WhenReadyListener.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6cadf474e1d28cb626721dea3653d2c1773313bc83887596da0287a3fc08ecb
products:
  - Marketing Cloud Engagement
---
# WhenReadyListener

## Package

`com.salesforce.marketingcloud.pushfeature`

## Overview

A functional interface that serves as a callback mechanism for when the PushFeature component becomes ready for use in the Salesforce Marketing Cloud Unified SDK.

## Type

`fun interface` (Functional Interface)

## Description

This interface defines a callback for when PushFeature is ready. As a functional interface, it can be implemented using lambda expressions in Kotlin.

## Methods

### ready

```kotlin
abstract fun ready(pushFeature: PushFeature)
```

Called when PushFeature is ready for use.

**Parameters:**

- `pushFeature`: `PushFeature` - The PushFeature instance that is now ready

**Returns:** `Unit`

## Platform

- androidJvm

## Module Information

- **Module:** Push Feature Module
- **Version:** 2.0.0
- **SDK Version:** 11.0.0 (Salesforce Marketing Cloud Unified SDK)

## Usage

As a functional interface, `WhenReadyListener` can be implemented using lambda expressions:

```kotlin
// Lambda implementation
val listener = WhenReadyListener { pushFeature ->
    // Use the ready PushFeature instance
}
```
