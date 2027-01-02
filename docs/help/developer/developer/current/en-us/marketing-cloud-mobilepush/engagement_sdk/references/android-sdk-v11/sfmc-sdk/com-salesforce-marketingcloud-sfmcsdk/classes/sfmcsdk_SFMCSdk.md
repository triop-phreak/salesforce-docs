---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a78be14da4e36ee676948c48e80984e8354224125c0fb130528a2c88937f8db
title: Salesforce Marketing Cloud Android SDK v11.0
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/sfmc-sdk/com-salesforce-marketingcloud-sfmcsdk/classes/sfmcsdk_SFMCSdk.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/sfmcsdk_SFMCSdk.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cbdf1ce2b4ef8db63d9e33f72b7474524196b8819daa44b24b4a46aba6e01702
products:
  - Marketing Cloud Engagement
---
# Salesforce Marketing Cloud Android SDK v11.0

This package contains the core components for the Salesforce Marketing Cloud Unified SDK, providing configuration and initialization functionality for Mobile App Messaging, Marketing Cloud Engagement, Personalization, and Data Cloud (CDP).

## Usage Pattern

1. Build configuration using `SFMCSdkModuleConfig`
2. Call `SFMCSdk.configure()` with the configuration
3. Register `SFMCSdkReadyListener` to receive SDK instance when ready
4. Use `InitializationListener` to monitor initialization status

## SFMCSdk Class

**Package:** `com.salesforce.marketingcloud.sfmcsdk`  
**Since:** 1.0.0

### Overview

```kotlin
class SFMCSdk
```

The `SFMCSdk` class serves as the configuration entry point for Salesforce Marketing Cloud services including Mobile App Messaging, Marketing Cloud Engagement, Personalization, and Data Cloud (CDP). After configuration, it provides access to tracking and Identity management functionality.

**Thread Safety:** The SDK is thread-safe and can be used from any thread, though initialization should occur on the main thread.

### Usage Example

```kotlin
// Configure the SDK with desired modules
SFMCSdk.configure(context, config) { status ->
  if (status.status == InitializationStatus.SUCCESS) {
    // SDK is ready to use
    SFMCSdk.requestSdk { sdk ->
      // Access SDK functionality
      sdk.track(Event("app_open"))
      sdk.identity.edit {
        setProfileId("123")
      }
    }
  }
}
```

### Properties

#### config

```kotlin
val config: SFMCSdkModuleConfig
```

The module configuration settings.

#### identity

```kotlin
var identity: Identity
```

Identity class for identity management operations.

### Methods

#### getSdkState

```kotlin
fun getSdkState(): JSONObject
```

**Returns:** The current state of all SDK modules as a JSONObject.

### Nested Types

#### Companion

```kotlin
object Companion
```

Companion object providing static methods for SDK initialization and operations.

---

## SFMCSdk.Companion

**Package:** `com.salesforce.marketingcloud.sfmcsdk`

### Overview

Companion object for the Salesforce Marketing Cloud Unified SDK, providing static methods for SDK initialization, configuration, and event tracking.

### Properties

#### initializationState

```kotlin
@JvmStatic
val initializationState: InitializationState
```

Returns the current initialization state of the SDK.

#### SDK_VERSION_NAME

```kotlin
const val SDK_VERSION_NAME: String
```

The version name of the SDK.

### Methods

#### configure

```kotlin
@MainThread
@JvmStatic
@JvmOverloads
fun configure(
    context: Context,
    config: SFMCSdkModuleConfig,
    listener: InitializationListener? = null
)
```

Initializes the SDK with the provided configuration.

**Parameters:**

- `context`: Android application context
- `config`: SDK module configuration
- `listener`: Optional callback notified when initialization completes

**Annotations:**

- `@MainThread`: Must be called on the main thread
- `@JvmStatic`: Accessible from Java as a static method
- `@JvmOverloads`: Provides overloaded versions for Java

**Notes:**

- Subsequent calls with identical config values are ignored
- Callers of `requestSdk()` are notified before the `InitializationListener`

#### requestSdk

```kotlin
@JvmStatic
fun requestSdk(listener: SFMCSdkReadyListener)
```

Asynchronously requests an instance of the SDK.

**Parameters:**

- `listener`: Callback that receives the SDK instance when ready

**Behavior:**

- Called immediately if SDK is already initialized
- Called upon completion if `configure()` is in progress
- **Not called** if initialization fails with `FAILURE` status
- Listener list cleared on failure

#### track

```kotlin
@JvmStatic
fun track(vararg events: Event?)
```

Tracks one or more events, dispatching them to all registered SDK modules.

**Parameters:**

- `events`: Variable number of Event objects to track

#### sendImmediate

```kotlin
@JvmStatic
fun sendImmediate(event: Event)
```

Tracks a high-priority event and schedules immediate delivery of queued events.

**Parameters:**

- `event`: The event to track with high priority

**Notes:**

- Unlike `track()`, attempts prompt delivery rather than waiting for scheduled delivery

#### flush

```kotlin
@JvmStatic
fun flush()
```

Schedules a flush of all queued events.

**Notes:**

- Subject to a 60-second throttling period between consecutive flush calls
- Deferred requests wait until the throttle window elapses

#### setLogging

```kotlin
@JvmStatic
fun setLogging(
    level: LogLevel,
    listener: LogListener?,
    vararg modules: ModuleLogger
)
```

Enables or disables logging in the SDK.

**Parameters:**

- `level`: The desired log level
- `listener`: Optional callback for log events
- `modules`: Variable number of module loggers to configure

## SFMCSdkModuleConfig

**Package:** `com.salesforce.marketingcloud.sfmcsdk`

### Overview

```kotlin
class SFMCSdkModuleConfig
```

A configuration class for building and managing module configurations supported by the Salesforce Marketing Cloud Unified SDK. This class is used to initialize the SDK through `SFMCSdk.configure()`.

### Description

Class which helps in building all configs that SFMCSdk supports. The SDK is initialized only with configurations provided by this class. Callers can provide configurations only for modules that need to be initialized.

### Properties

| Property                            | Type                                 | Description                                |
| ----------------------------------- | ------------------------------------ | ------------------------------------------ |
| `cdpModuleConfig`                   | `CdpModuleConfig?`                   | Configuration for CDP module               |
| `engagementModuleConfig`            | `EngagementModuleConfig?`            | Configuration for Engagement module        |
| `inAppMessagingFeatureModuleConfig` | `InAppMessagingFeatureModuleConfig?` | Configuration for In-App Messaging feature |
| `mamModuleConfig`                   | `MamModuleConfig?`                   | Configuration for MAM module               |
| `personalizationModuleConfig`       | `PersonalizationModuleConfig?`       | Configuration for Personalization module   |
| `pushFeatureModuleConfig`           | `PushFeatureModuleConfig?`           | Configuration for Push feature             |

### Nested Types

#### Builder

```kotlin
class Builder
```

A builder class for creating various module configurations supported by the SDK.

#### Companion

```kotlin
object Companion
```

Companion object for `SFMCSdkModuleConfig`.

---

## SFMCSdkModuleConfig.Builder

**Package:** `com.salesforce.marketingcloud.sfmcsdk`  
**Parent Class:** `SFMCSdkModuleConfig`

### Overview

Builder class for creating configurations supported by `SFMCSdk`. Accepts configs implementing the `Config` interface, including `EngagementModuleConfig`, `PersonalizationModuleConfig`, and `CdpModuleConfig`.

### Constructor

```kotlin
constructor()
```

Creates a new Builder instance.

### Properties

#### cdpModuleConfig

```kotlin
var cdpModuleConfig: CdpModuleConfig?
```

Configuration for the CDP module.

#### engagementModuleConfig

```kotlin
var engagementModuleConfig: EngagementModuleConfig?
```

Configuration for the Engagement module.

#### inAppMessagingFeatureModuleConfig

```kotlin
var inAppMessagingFeatureModuleConfig: InAppMessagingFeatureModuleConfig?
```

Configuration for the In-App Messaging feature module.

#### mamModuleConfig

```kotlin
var mamModuleConfig: MamModuleConfig?
```

Configuration for the MAM module.

#### personalizationModuleConfig

```kotlin
var personalizationModuleConfig: PersonalizationModuleConfig?
```

Configuration for the Personalization module.

#### pushFeatureModuleConfig

```kotlin
var pushFeatureModuleConfig: PushFeatureModuleConfig?
```

Configuration for the Push feature module.

### Methods

#### build

```kotlin
fun build(): SFMCSdkModuleConfig
```

Builds the `SFMCSdkModuleConfig` with the configured Builder. All module configs provided through the Builder are initialized.

**Returns:** `SFMCSdkModuleConfig`

---

## InitializationStatus Interface

**Package:** `com.salesforce.marketingcloud.sfmcsdk`

### Overview

```kotlin
interface InitializationStatus
```

The initialization status interface for the Salesforce Marketing Cloud Unified SDK.

### Properties

#### status

```kotlin
abstract val status: Int
```

The status of the SDK's initialization result.

### Nested Types

#### Companion

```kotlin
object Companion
```

Companion object containing status constants.

### Constants (InitializationStatus.Companion)

#### SUCCESS

```kotlin
const val SUCCESS: Int = 1
```

The SDK successfully initialized.

#### FAILURE

```kotlin
const val FAILURE: Int
```

The SDK failed to initialize successfully.

### Inheritors

- `SFMCSdkInitializationStatus`

---

## SFMCSdkInitializationStatus

**Package:** `com.salesforce.marketingcloud.sfmcsdk`

### Overview

```kotlin
class SFMCSdkInitializationStatus : InitializationStatus
```

`SFMCSdkInitializationStatus` is a class that implements the `InitializationStatus` interface. It provides an implementation for tracking the SDK initialization state.

### Inheritance

```
InitializationStatus
    ↳ SFMCSdkInitializationStatus
```

### Properties

#### status

```kotlin
open override val status: Int
```

The SDK's initialization status value.

---

## InitializationState Enum

**Package:** `com.salesforce.marketingcloud.sfmcsdk`  
**Type:** `enum`

### Overview

```kotlin
enum class InitializationState
```

An enumeration that represents the current initialization state of the Salesforce Marketing Cloud SDK.

### Enum Values

| Value          | Description                                                        |
| -------------- | ------------------------------------------------------------------ |
| `NONE`         | SDK has not started initialization                                 |
| `INITIALIZING` | SDK is currently in the process of initializing                    |
| `READY`        | SDK has completed initialization successfully and is ready for use |
| `ERROR`        | SDK initialization failed due to an error                          |

### Properties

#### entries

```kotlin
val entries: EnumEntries<InitializationState>
```

Returns an immutable list of all enum entries in declaration order.

### Methods

#### valueOf

```kotlin
fun valueOf(value: String): InitializationState
```

Returns the enum constant matching the specified name. The string must exactly match an enum constant identifier.

**Parameters:**

- `value`: The name of the enum constant

**Returns:** The enum constant of this type with the specified name

#### values

```kotlin
fun values(): Array<InitializationState>
```

Returns an array of all enum constants in declaration order.

**Returns:** Array containing all enum constants

---

## Type Aliases

### InitializationListener

```kotlin
typealias InitializationListener = (InitializationStatus) -> Unit
```

Observer function notified when SDK initialization completes.

**Parameters:**

- `InitializationStatus`: The status object containing initialization result

### SFMCSdkReadyListener

```kotlin
interface SFMCSdkReadyListener
```

Functional interface that provides a valid `SFMCSdk` instance when ready.

**Behavior:**

- Called immediately if SDK is already initialized
- Called upon completion if `configure()` is in progress
- **Not called** if initialization fails with `FAILURE` status
- Listener list cleared on failure
