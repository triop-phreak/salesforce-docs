---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c220f25fe23aac166c42d65f126f6492224c07d1371fdffa936e9580d7eaa94
title: MobileAppMessaging
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/mobile-app-messaging-sdk/com-salesforce-marketingcloud-mobileappmessaging/classes/mobileappmessaging_MobileAppMessaging.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/mobileappmessaging_MobileAppMessaging.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c12f7965830ebfdf8f0d7c0df77ca829acaaa6c80a49f7d9e3e6e3931647237
products:
  - Marketing Cloud Engagement
---
# MobileAppMessaging

## Overview

The main entry point for the MobileAppMessaging module in the Salesforce Marketing Cloud Unified SDK. This class implements a singleton pattern with asynchronous initialization and component management.

**Package:** `com.salesforce.marketingcloud.mobileappmessaging`

**Inheritance:** `MobileAppMessaging : ModuleInterface`

---

## Nested Types

### Companion

```kotlin
object Companion
```

Companion object for the MobileAppMessaging class.

#### getInstance

```kotlin
fun getInstance(): MobileAppMessaging?
```

Gets the singleton instance of `MobileAppMessaging`.

**Returns:** `MobileAppMessaging?`

#### getSdkVersionName

```kotlin
fun getSdkVersionName(): String
```

Returns the SDK version name.

**Returns:** `String`

#### isInitializing

```kotlin
@JvmStatic
fun isInitializing(): Boolean
```

Checks if `MobileAppMessaging` is currently initializing.

**Returns:** `Boolean`

#### isReady

```kotlin
@JvmStatic
fun isReady(): Boolean
```

Checks if `MobileAppMessaging` is ready for use.

**Returns:** `Boolean`

#### requestSdk

```kotlin
@JvmStatic
fun requestSdk(listener: MobileAppMessaging.WhenReadyListener)

@JvmStatic
fun requestSdk(looper: Looper?, listener: MobileAppMessaging.WhenReadyListener)
```

An asynchronous request for an instance of `MobileAppMessaging`.

**Parameters:**

- `listener` - The `WhenReadyListener` to call when the module is ready.
- `looper` - Optional `Looper` for the callback.

#### unregisterWhenReadyListener

```kotlin
@JvmStatic
fun unregisterWhenReadyListener(listener: MobileAppMessaging.WhenReadyListener)
```

Removes a `WhenReadyListener` from the queue.

**Parameters:**

- `listener` - The `WhenReadyListener` to remove.

### InitializationListener

```kotlin
fun interface InitializationListener
```

Functional interface for receiving initialization completion callbacks.

#### complete

```kotlin
abstract fun complete(status: MobileAppMessagingInitializationStatus)
```

Called when initialization completes.

**Parameters:**

- `status` - The `MobileAppMessagingInitializationStatus` result.

### WhenReadyHandler

```kotlin
abstract class WhenReadyHandler(
    looper: Looper?,
    val listener: MobileAppMessaging.WhenReadyListener
)
```

Handler class for processing asynchronous SDK requests.

**Parameters:**

- `looper` - Optional Looper for handler operations
- `listener` - The WhenReadyListener callback

#### completed

```kotlin
@Volatile var completed: Boolean
  private set
```

A volatile `Boolean` property on `WhenReadyHandler`. Your app can read this property, but only the SDK can set it.

#### deliverSdk

```kotlin
fun deliverSdk()
```

Delivers the SDK instance to the listener.

### WhenReadyListener

```kotlin
fun interface WhenReadyListener
```

Functional interface callback for when the MobileAppMessaging module is ready for use.

---

## Properties

### state

```kotlin
open override val state: JSONObject
```

Provides the current state of the MobileAppMessaging SDK as a JSON object.

**Returns:** JSONObject containing:

- Module information
- Readiness status
- Initialization configuration
- Component states
- Storage manager status
- Error object if state creation fails

---

## Methods

### getAnalyticsManager

```kotlin
fun getAnalyticsManager(): AnalyticsManager
```

Retrieves the analytics component for managing analytics state.

**Returns:** `AnalyticsManager` instance

### getRegistrationManager

```kotlin
fun getRegistrationManager(): RegistrationManager
```

Retrieves the registration component for managing device registration.

**Returns:** `RegistrationManager` instance

### getVersionName

```kotlin
fun getVersionName(): String
```

Gets the version name of the module.

**Returns:** String representing the module version

## Related Classes

- [AnalyticsManager](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/mobileappmessaging/com.salesforce.marketingcloud.mobileappmessaging.analytics/-analytics-manager/index.html)
- [RegistrationManager](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/mobileappmessaging/com.salesforce.marketingcloud.mobileappmessaging.registration/-registration-manager/index.html)
