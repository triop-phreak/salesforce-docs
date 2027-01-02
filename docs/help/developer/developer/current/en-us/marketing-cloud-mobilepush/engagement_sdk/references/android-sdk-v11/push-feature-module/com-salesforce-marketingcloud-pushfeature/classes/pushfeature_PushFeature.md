---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d48d5e58948df05eafe623d4b1f71b6f77471b11fb4b88dd514370bc3ebbd8d
title: PushFeature
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/push-feature-module/com-salesforce-marketingcloud-pushfeature/classes/pushfeature_PushFeature.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/pushfeature_PushFeature.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb3496954fad721a98c0c37faa85b195172de1e7a3adb7e7a3c4dea140e8cb5e
products:
  - Marketing Cloud Engagement
---
# PushFeature

**Package:** `com.salesforce.marketingcloud.pushfeature`

**Type:** `class`

**Implements:** `ModuleInterface`

## Description

Main class for the Push Feature Module.

This class provides comprehensive functionality for push notifications and related features within the Salesforce Marketing Cloud SDK.

**Key Features:**

- Firebase Cloud Messaging (FCM) integration
- Push token management and refresh
- Push notification enablement/disablement
- Silent push message handling
- Job scheduling for background operations
- State management and debugging capabilities

**Initialization Pattern:**

- Singleton pattern with thread-safe initialization
- State management and lifecycle handling
- Component-based architecture
- Proper error handling and logging
- Asynchronous initialization with completion callbacks

**Thread Safety:** This class is thread-safe and uses atomic operations for state management. All public methods can be called from any thread.

**Since:** 1.0.0

## Example Usage

```kotlin
// Initialize PushFeature module
PushFeature.init(context, config, sdkComponents) { status ->
    if (status.isUsable) {
        val pushFeature = PushFeature.getInstance()
        val pushMessageManager = pushFeature.getPushMessageManager()
        // Register for token refresh events
        pushMessageManager.registerTokenRefreshListener { token ->
            // Handle new token
        }
    }
}
```

## Types

### Companion

`object Companion`

#### getInstance

```kotlin
@JvmStatic
fun getInstance(): PushFeature
```

Returns an instance of `PushFeature`.

**Returns:** The `PushFeature` instance

---

#### init

```kotlin
@JvmStatic
fun init(
    context: Context,
    config: PushFeatureConfig,
    sdkComponents: SFMCSdkComponents,
    listener: InitializationListener? = null
)
```

Initializes the `PushFeature` module with the provided configuration.

---

#### isInitializing

```kotlin
@JvmStatic
fun isInitializing(): Boolean
```

Checks if `PushFeature` is initializing.

**Returns:** `Boolean`

---

#### isReady

```kotlin
@JvmStatic
fun isReady(): Boolean
```

Checks if `PushFeature` is ready for use.

**Returns:** `Boolean`

---

#### notifyReady

```kotlin
fun notifyReady()
```

---

#### requestSdk

```kotlin
@JvmStatic
fun requestSdk(listener: WhenReadyListener)
```

```kotlin
@JvmStatic
fun requestSdk(
    looper: Looper?,
    listener: WhenReadyListener
)
```

Requests an instance of `PushFeature` asynchronously.

---

#### unregisterWhenReadyListener

```kotlin
@JvmStatic
fun unregisterWhenReadyListener(listener: WhenReadyListener)
```

Prevents a `WhenReadyListener` from returning an instance of `PushFeature`.

## Properties

### state

```kotlin
open override val state: JSONObject
```

Returns the current state of the PushFeature module as a JSONObject.

## Methods

### getConfig

```kotlin
fun getConfig(): PushFeatureConfig
```

Gets the configuration used to initialize this PushFeature instance.

**Returns:** The `PushFeatureConfig` instance

---

### getInitializationStatus

```kotlin
fun getInitializationStatus(): PushFeatureInitializationStatus?
```

Gets the initialization status of this PushFeature instance.

**Returns:** The initialization status or null if not initialized

---

### getNotificationManager

```kotlin
fun getNotificationManager(): NotificationManager
```

Gets the NotificationManager instance for notification operations.

**Returns:** The `NotificationManager` instance

---

### getPushMessageManager

```kotlin
fun getPushMessageManager(): PushMessageManager
```

Gets the PushMessageManager instance for push notification operations.

**Returns:** The `PushMessageManager` instance

---

### isTornDown

```kotlin
fun isTornDown(): Boolean
```

Checks if the PushFeature instance is torn down.

**Returns:** `true` if torn down, `false` otherwise
