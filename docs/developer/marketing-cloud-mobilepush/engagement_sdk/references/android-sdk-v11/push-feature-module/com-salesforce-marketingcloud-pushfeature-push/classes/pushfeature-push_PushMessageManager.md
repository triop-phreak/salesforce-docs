---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33585e7bbb38413c2246bcade6fca6c8ee4027b6c0b450ba4b28bca274db275a
title: PushMessageManager
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/push-feature-module/com-salesforce-marketingcloud-pushfeature-push/classes/pushfeature-push_PushMessageManager.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/pushfeature-push_PushMessageManager.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c78283592308e4ec6f48825ab2da3ff0c11a6d0923644bff23c8037cc5e4c773
products:
  - Marketing Cloud Engagement
---
# PushMessageManager

**Package:** `com.salesforce.marketingcloud.pushfeature.push`

**Module:** Push Feature Module v2.0.0

## Overview

```kotlin
abstract class PushMessageManager
```

Abstract class for managing push messages in the PushFeature module. Provides APIs for token management, message handling, and push enablement.

This class serves as the public interface for push functionality, similar to the original PushMessageManager in the main SDK.

## Constructors

### PushMessageManager

```kotlin
constructor()
```

## Nested Types

### Companion

```kotlin
object Companion
```

#### isMarketingCloudPush

```kotlin
@JvmStatic
fun isMarketingCloudPush(message: RemoteMessage?): Boolean
```

Checks whether a `RemoteMessage` comes from Marketing Cloud.

### PushStatus

```kotlin
sealed interface PushStatus
```

Represents the current state of push enablement, providing detailed information about why push notifications might be disabled.

**Inheritors:** `Enabled`, `Disabled`

#### Enabled

```kotlin
data object Enabled : PushMessageManager.PushStatus
```

Push notifications are fully enabled and functional.

#### Disabled

```kotlin
data class Disabled(
    val isSdkPushEnabled: Boolean,
    val hasSystemPermission: Boolean
) : PushMessageManager.PushStatus
```

Push notifications are disabled. The properties show what to fix.

#### PushStatus.Companion

```kotlin
object Companion
```

The companion object of `PushStatus` has one function, `create`.

```kotlin
fun create(
    isSdkPushEnabled: Boolean,
    hasSystemPermission: Boolean
): PushMessageManager.PushStatus
```

Creates a `PushStatus` from its component parts.

### PushTokenRefreshListener

```kotlin
fun interface PushTokenRefreshListener
```

Listener interface for push token refresh events.

#### onTokenRefreshed

```kotlin
abstract fun onTokenRefreshed(token: String)
```

Called each time the SDK fetches a new push token from the system.

### SilentPushListener

```kotlin
fun interface SilentPushListener
```

Listener interface for silent push messages. Silent push messages are background messages that don't display notifications.

#### onSilentPushReceived

```kotlin
abstract fun onSilentPushReceived(data: Map<String, String>)
```

Called when the SDK receives a silent push message.

## Methods

### enablePush

```kotlin
abstract fun enablePush()
```

Enables push messaging in the SDK. Push messaging is on by default. If after enabling push you still don't see notifications then check the system notification settings.

### disablePush

```kotlin
abstract fun disablePush()
```

Disables push messaging in the SDK. Calling this will result in no push messages being sent to the device.

### isPushEnabled

```kotlin
abstract fun isPushEnabled(): Boolean
```

Returns whether or not push messaging is enabled. If false then no push messages will be sent to the device.

**Returns:** `Boolean` - True if push messaging is enabled

### getPushEnabledState

```kotlin
abstract fun getPushEnabledState(): PushMessageManager.PushStatus
```

Returns the current state of push messaging enablement with detailed information about why push notifications might be disabled.

**Returns:** `PushMessageManager.PushStatus` - Current push status

### getPushToken

```kotlin
abstract fun getPushToken(): String?
```

Returns the push token used to push. This is either the value retrieved by the SDK or the one provided in `setPushToken`.

**Returns:** `String?` - The push token, or null if not available

### setPushToken

```kotlin
abstract fun setPushToken(pushToken: String)
```

Only call this method if you are handling the request, and refresh of, the push token from Google. Set the push token to be used by the Marketing Cloud to send push messages to the device. The push token is a required value to send a registration payload to the Marketing Cloud so if you fail to set this value you will not see updates to the registration.

**Parameters:**

- `pushToken: String` - The push token from Google

### handleMessage (RemoteMessage)

```kotlin
abstract fun handleMessage(message: RemoteMessage): Boolean
```

Handles the remote message payload for any message sent from the Marketing Cloud.

**Parameters:**

- `message: RemoteMessage` - The remote message to handle

**Returns:** `Boolean` - True if the message was handled

### handleMessage (Map)

```kotlin
abstract fun handleMessage(pushData: Map<String, String>): Boolean
```

Handles the push message payload for any message sent from the Marketing Cloud.

**Parameters:**

- `pushData: Map<String, String>` - The push message data

**Returns:** `Boolean` - True if the message was handled

### getPushDebugInfo

```kotlin
abstract fun getPushDebugInfo(): JSONObject
```

Returns information that can help investigate push message issues. Please be sure to provide this information when submitting a request for support.

**Returns:** `JSONObject` - Debug information as JSON

### registerTokenRefreshListener

```kotlin
abstract fun registerTokenRefreshListener(listener: PushMessageManager.PushTokenRefreshListener)
```

Registers the provided `PushTokenRefreshListener`.

**Parameters:**

- `listener: PushMessageManager.PushTokenRefreshListener` - The listener to register

### unregisterTokenRefreshListener

```kotlin
abstract fun unregisterTokenRefreshListener(listener: PushMessageManager.PushTokenRefreshListener)
```

Unregisters the provided `PushTokenRefreshListener`.

**Parameters:**

- `listener: PushMessageManager.PushTokenRefreshListener` - The listener to unregister

### registerSilentPushListener

```kotlin
abstract fun registerSilentPushListener(listener: PushMessageManager.SilentPushListener)
```

Registers the provided `SilentPushListener`.

**Parameters:**

- `listener: PushMessageManager.SilentPushListener` - The listener to register

### unregisterSilentPushListener

```kotlin
abstract fun unregisterSilentPushListener(listener: PushMessageManager.SilentPushListener)
```

Unregisters the provided `SilentPushListener`.

**Parameters:**

- `listener: PushMessageManager.SilentPushListener` - The listener to unregister
