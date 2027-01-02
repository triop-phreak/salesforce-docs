---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9ae7718cc2978f1e458a42f91c52ec56bec4d20acb3dff603dc70fdfeab2598
title: InAppMessagingFeature
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/in-app-messaging-feature-module/com-salesforce-marketingcloud-inappmessagingfeature/classes/inappmessagingfeature_InAppMessagingFeature.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/inappmessagingfeature_InAppMessagingFeature.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6657bb5ffbb6195642fc189ae2829f38eaea31b146ae94439c93eb6649c76ce
products:
  - Marketing Cloud Engagement
---
# InAppMessagingFeature

**Package:** `com.salesforce.marketingcloud.inappmessagingfeature`

**Module:** In App Messaging Feature Module v1.0.0

**SDK:** Salesforce Marketing Cloud Unified SDK 11.0.0

## Overview

```kotlin
class InAppMessagingFeature : ModuleInterface
```

The InAppMessagingFeature class provides comprehensive functionality for managing in-app messages and related features within the Salesforce Marketing Cloud SDK.

**Since:** 1.0.0

### Key Features

- Displaying in-app messages triggered by marketing campaigns
- Controlling message display with an event listener
- Customizing message appearance with typeface and status bar color
- Programmatically showing previously blocked messages

### Thread Safety

This class is thread-safe and uses atomic operations for state management. All public methods can be called from any thread.

## Example Usage

```kotlin
// Access the InAppMessagingFeature asynchronously
InAppMessagingFeature.requestSdk { inAppMessagingFeature ->
  val manager = inAppMessagingFeature.getInAppMessageManager()

  // Set a listener to control message display
  manager.setInAppMessageListener(object : InAppMessageManager.EventListener {
    override fun shouldShowMessage(message: InAppMessage): Boolean {
      // Return true to display the message, false to suppress it
      return true
    }

    override fun didShowMessage(message: InAppMessage) {
      // Called when the message is displayed on screen
    }

    override fun didCloseMessage(message: InAppMessage, action: InAppMessageCloseAction) {
      // Called when the message is dismissed
    }
  })
}
```

## Members

### Types

#### Companion

```kotlin
object Companion
```

The companion object has these functions.

##### getInstance

```kotlin
@JvmStatic
fun getInstance(): InAppMessagingFeature
```

Returns an instance of `InAppMessagingFeature`.

**Returns:** `InAppMessagingFeature`

##### isInitializing

```kotlin
@JvmStatic
fun isInitializing(): Boolean
```

Checks if `InAppMessagingFeature` is currently initializing.

**Returns:** `Boolean`

##### isReady

```kotlin
@JvmStatic
fun isReady(): Boolean
```

Checks if `InAppMessagingFeature` is ready for use.

**Returns:** `Boolean`

##### unregisterWhenReadyListener

```kotlin
@JvmStatic
fun unregisterWhenReadyListener(listener: WhenReadyListener)
```

Prevents a `WhenReadyListener` from returning an instance of `InAppMessagingFeature`.

**Parameters:**

- `listener` - The `WhenReadyListener` to unregister

### Properties

#### state

```kotlin
open override val state: JSONObject
```

Returns the current state of the InAppMessagingFeature module as a JSONObject.

## Functions

### getConfig

```kotlin
fun getConfig(): InAppMessagingFeatureConfig
```

Gets the configuration used to initialize this InAppMessagingFeature instance.

**Returns:** `InAppMessagingFeatureConfig`

---

### getInAppMessageManager

```kotlin
fun getInAppMessageManager(): InAppMessageManager
```

Gets the In-App Message Manager for managing in-app messages.

**Returns:** `InAppMessageManager`

---

### getInitializationStatus

```kotlin
fun getInitializationStatus(): InAppMessagingFeatureInitializationStatus?
```

Gets the initialization status of this InAppMessagingFeature instance.

**Returns:** `InAppMessagingFeatureInitializationStatus?`

---

### isTornDown

```kotlin
fun isTornDown(): Boolean
```

Checks if the InAppMessagingFeature instance is torn down.

**Returns:** `Boolean`

## See Also

- InAppMessagingFeatureConfig

---

**Target:** androidJvm
