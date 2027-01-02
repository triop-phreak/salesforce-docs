---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5892e03821099484e01b449e882f8a504ca916ad832321f377b03372b9335f0
title: MarketingCloudSdk
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/marketing-cloud-sdk/com-salesforce-marketingcloud/classes/_MarketingCloudSdk.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/_MarketingCloudSdk.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8a56d4576d5aad35b0bbe46c351d2f6d6f4fef05ff5f1b0c4e47a32730fbc10
products:
  - Marketing Cloud Engagement
---
# MarketingCloudSdk

## Overview

**Package:** `com.salesforce.marketingcloud`

**Interfaces:** `ControlChannel.ControlChannelListener`, `ModuleInterface`

The main SDK class for Salesforce Marketing Cloud Unified SDK. This class provides the primary interface for initializing and interacting with the Marketing Cloud SDK.

---

## Nested Types

### InitializationListener

```kotlin
interface InitializationListener
```

An interface that provides an `InitializationStatus` when SDK initialization completes. It has one method, `complete`, which the SDK calls when initialization completes.

```kotlin
abstract fun complete(@NonNull status: InitializationStatus)
```

**Parameters:**

- `status` (`InitializationStatus`) - The status of the SDK initialization

### WhenReadyListener

```kotlin
interface WhenReadyListener
```

An interface that provides a valid `MarketingCloudSdk` instance when ready.

---

## Properties

### analyticsManager

```kotlin
@NonNull
open val analyticsManager: AnalyticsManager
```

Provides access to the analytics management functionality.

---

### instance

```kotlin
@Nullable
open val instance: MarketingCloudSdk
```

Returns the current SDK instance, or null if not initialized.

---

### isInitializing

```kotlin
open val isInitializing: Boolean
```

Indicates whether the SDK is currently in the initialization process.

---

### isReady

```kotlin
open val isReady: Boolean
```

Indicates whether the SDK has completed initialization and is ready to use.

---

## Methods

### init

```kotlin
@MainThread
open fun init(
    @NonNull context: Context,
    @NonNull config: MarketingCloudConfig,
    @Nullable listener: InitializationListener
)
```

Initializes the SDK with the provided configuration. Must be called from the main thread.

**Parameters:**

- `context` - Android application context
- `config` - Marketing Cloud configuration object
- `listener` - Optional callback for initialization completion

---

### requestSdk

```kotlin
open fun requestSdk(@NonNull listener: WhenReadyListener)
```

Asynchronous request for an SDK instance.

**Parameters:**

- `listener` - Callback that receives the SDK instance when ready

```kotlin
open fun requestSdk(
    @Nullable looper: Looper,
    @NonNull listener: WhenReadyListener
)
```

Asynchronous request for an SDK instance with custom looper.

**Parameters:**

- `looper` - Custom looper for callback execution
- `listener` - Callback that receives the SDK instance when ready

---

### unregisterWhenReadyListener

```kotlin
open fun unregisterWhenReadyListener(@NonNull listener: WhenReadyListener)
```

Prevents a `WhenReadyListener` from receiving the SDK instance.

**Parameters:**

- `listener` - The listener to unregister

---

### getMarketingCloudConfig

```kotlin
@NonNull
open fun getMarketingCloudConfig(): MarketingCloudConfig
```

**Returns:** The `MarketingCloudConfig` instance used to initialize the SDK.

---

### getInitializationStatus

```kotlin
@NonNull
open fun getInitializationStatus(): InitializationStatus
```

**Returns:** The current initialization status of the SDK.

---

### getRegistrationManager

```kotlin
@NonNull
open fun getRegistrationManager(): RegistrationManager
```

**Returns:** The registration manager for device registration operations.

---

### getInboxMessageManager

```kotlin
@NonNull
open fun getInboxMessageManager(): InboxMessageManager
```

**Returns:** The inbox message manager for handling inbox messages.

---

### getRegionMessageManager

```kotlin
@NonNull
open fun getRegionMessageManager(): RegionMessageManager
```

**Returns:** The region message manager for location-based messaging.

---

### getSdkState

```kotlin
@NonNull
open fun getSdkState(): JSONObject
```

**Returns:** A JSON object containing the current state of the SDK.

---

### getSdkVersionName

```kotlin
@NonNull
open fun getSdkVersionName(): String
```

**Returns:** The version name of the SDK as a string.

---

### getSdkVersionCode

```kotlin
open fun getSdkVersionCode(): Int
```

**Returns:** The version code of the SDK as an integer.

---

### setLogLevel

```kotlin
open fun setLogLevel(level: Int)
```

Sets the logging level for the SDK.

**Parameters:**

- `level` - The desired log level

---

### getLogLevel

```kotlin
open fun getLogLevel(): Int
```

**Returns:** The current log level.

---

### setLogListener

```kotlin
open fun setLogListener(@Nullable logListener: MCLogListener)
```

Sets a custom log listener for SDK logging events.

**Parameters:**

- `logListener` - Optional custom log listener implementation
