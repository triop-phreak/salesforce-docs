---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a93f5b1792be2c63b3a9884857643edbbb095e64e3d2ca01c2cd6eb6e518d0b8
title: RegionMessageManager
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/marketing-cloud-sdk/com-salesforce-marketingcloud-messages/interfaces/messages_RegionMessageManager.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/messages_RegionMessageManager.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f03a948082dbf3c6b6ea3270ce92004f171f151f555727f7ba3d50a7fb58c83
products:
  - Marketing Cloud Engagement
---
# RegionMessageManager

**Package:** `com.salesforce.marketingcloud.messages`

**Type:** Interface

## Description

An interface for managing region-based messaging (geofence and proximity) in the Salesforce Marketing Cloud SDK. This interface provides methods to enable/disable geofence and proximity messaging, check their status, and register/unregister listeners for message responses and region transition events.

## Nested Types

### GeofenceMessageResponseListener

```kotlin
interface GeofenceMessageResponseListener
```

Interface for listening to geofence message response events.

#### onGeofenceMessageResponse

```kotlin
abstract fun onGeofenceMessageResponse(@NonNull response: GeofenceMessageResponse)
```

Called when a geofence message response event occurs.

**Parameters:**

- `response` (`GeofenceMessageResponse`) - The geofence message response

### ProximityMessageResponseListener

```kotlin
interface ProximityMessageResponseListener
```

Interface for listening to proximity message response events.

#### onProximityMessageResponse

```kotlin
abstract fun onProximityMessageResponse(@NonNull response: ProximityMessageResponse)
```

Called when a proximity message response event occurs.

**Parameters:**

- `response` (`ProximityMessageResponse`) - The proximity message response

### RegionTransitionEventListener

```kotlin
interface RegionTransitionEventListener
```

Interface to use to listen for region (Geofence/Proximity) transition (enter/exit) events. When these methods are called, `messages()` in the provided `Region` is always empty. If a message attached to the region transition is meant to be shown as a notification, the SDK displays it shortly after this interface is notified of the event.

#### onTransitionEvent

```kotlin
abstract fun onTransitionEvent(transition: Int, @NonNull region: Region)
```

Called when the device enters or exits a region.

**Parameters:**

- `transition` (`Int`) - The transition type (see `Transition`)
- `region` (`Region`) - The region that was entered or exited

#### Transition Constants

The interface defines these constants for the `transition` parameter of [`onTransitionEvent`](#ontransitionevent).

| Constant             | Value | Transition                     |
| -------------------- | ----- | ------------------------------ |
| `TRANSITION_ENTERED` | `1`   | The device entered the region. |
| `TRANSITION_EXITED`  | `2`   | The device exited the region.  |

The interface also declares the `Transition` annotation class.

```kotlin
@Retention(value = RetentionPolicy.SOURCE)
annotation class Transition
```

## Methods

### Geofence Messaging Methods

#### enableGeofenceMessaging

```kotlin
@RequiresPermission(
    allOf = [
        Manifest.permission.ACCESS_FINE_LOCATION,
        Manifest.permission.ACCESS_BACKGROUND_LOCATION
    ]
)
abstract fun enableGeofenceMessaging(): Boolean
```

Enables geofence messaging.

**Returns:** `Boolean` - `true` if geofence messaging was successfully enabled, `false` otherwise.

**Required Permissions:**

- `Manifest.permission.ACCESS_FINE_LOCATION`
- `Manifest.permission.ACCESS_BACKGROUND_LOCATION`

#### disableGeofenceMessaging

```kotlin
abstract fun disableGeofenceMessaging()
```

Disables geofence messaging.

#### isGeofenceMessagingEnabled

```kotlin
abstract fun isGeofenceMessagingEnabled(): Boolean
```

Indicates whether geofence messaging is enabled.

**Returns:** `Boolean` - `true` if geofence messaging is enabled, `false` otherwise.

### Proximity Messaging Methods

#### enableProximityMessaging

```kotlin
@RequiresPermission(
    allOf = [
        Manifest.permission.ACCESS_FINE_LOCATION,
        Manifest.permission.ACCESS_BACKGROUND_LOCATION
    ]
)
abstract fun enableProximityMessaging(): Boolean
```

Enables proximity messaging.

**Returns:** `Boolean` - `true` if proximity messaging was successfully enabled, `false` otherwise.

**Required Permissions:**

- `Manifest.permission.ACCESS_FINE_LOCATION`
- `Manifest.permission.ACCESS_BACKGROUND_LOCATION`

#### disableProximityMessaging

```kotlin
abstract fun disableProximityMessaging()
```

Disables proximity messaging.

#### isProximityMessagingEnabled

```kotlin
abstract fun isProximityMessagingEnabled(): Boolean
```

Indicates whether proximity messaging is enabled.

**Returns:** `Boolean` - `true` if proximity messaging is enabled, `false` otherwise.

### Listener Registration Methods

#### registerGeofenceMessageResponseListener

```kotlin
abstract fun registerGeofenceMessageResponseListener(
    @NonNull listener: RegionMessageManager.GeofenceMessageResponseListener
)
```

Registers the provided listener for geofence message response events.

**Parameters:**

- `listener` - The `GeofenceMessageResponseListener` to register (must not be null)

#### unregisterGeofenceMessageResponseListener

```kotlin
abstract fun unregisterGeofenceMessageResponseListener(
    @NonNull listener: RegionMessageManager.GeofenceMessageResponseListener
)
```

Unregisters the provided listener for geofence message response events.

**Parameters:**

- `listener` - The `GeofenceMessageResponseListener` to unregister (must not be null)

#### registerProximityMessageResponseListener

```kotlin
abstract fun registerProximityMessageResponseListener(
    @NonNull listener: RegionMessageManager.ProximityMessageResponseListener
)
```

Registers the provided listener for proximity message response events.

**Parameters:**

- `listener` - The `ProximityMessageResponseListener` to register (must not be null)

#### unregisterProximityMessageResponseListener

```kotlin
abstract fun unregisterProximityMessageResponseListener(
    @NonNull listener: RegionMessageManager.ProximityMessageResponseListener
)
```

Unregisters the provided listener for proximity message response events.

**Parameters:**

- `listener` - The `ProximityMessageResponseListener` to unregister (must not be null)

#### registerRegionTransitionEventListener

```kotlin
abstract fun registerRegionTransitionEventListener(
    @NonNull listener: RegionMessageManager.RegionTransitionEventListener
)
```

Registers the provided listener for region transition events.

**Parameters:**

- `listener` - The `RegionTransitionEventListener` to register (must not be null)

#### unregisterRegionTransitionEventListener

```kotlin
abstract fun unregisterRegionTransitionEventListener(
    @NonNull listener: RegionMessageManager.RegionTransitionEventListener
)
```

Unregisters the provided listener for region transition events.

**Parameters:**

- `listener` - The `RegionTransitionEventListener` to unregister (must not be null)
