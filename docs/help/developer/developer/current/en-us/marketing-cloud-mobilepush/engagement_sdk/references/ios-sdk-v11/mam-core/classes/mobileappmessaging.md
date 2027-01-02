---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3a6afa5716727a8972e35268318557c689d590c13cb0c8183b638111e5575f1
title: MobileAppMessaging
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/ios-sdk-v11/mam-core/classes/mobileappmessaging.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/mobileappmessaging.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b4e364c78717279c2fd738d0a4737d9e193a1aab13635516cc51979723c4466
products:
  - Marketing Cloud Engagement
---
# MobileAppMessaging

`Class`

The main API class of the MAM Core (Mobile App Messaging) module. Use it to manage registration and analytics.

## Declaration

```swift
@objc(SFMobileAppMessaging)
public final class MobileAppMessaging : NSObject, SFMCModule, Publisher

@objc
public static func requestSdk(_ callback: @escaping (_ mamCore: MobileAppMessagingApi?) -> Void)

public func setRegistrationCallback(_ registrationCallback: @escaping (Dictionary<AnyHashable, Any>) -> Void)

public func unsetRegistrationCallback()

public func deviceIdentifier() -> String?

public func setAnalyticsEnabled(_ enabled: Bool)

public func isAnalyticsEnabled() -> Bool
```

## Request SDK Method

### `requestSdk(_:)`

Requests the MobileAppMessaging Module when it’s operational and safe to use. The provided callback will be invoked with the MobileAppMessaging Module when it’s ready. All MobileAppMessaging module-related API calls should be made within this function.

```swift
@objc
public static func requestSdk(_ callback: @escaping (_ mamCore: MobileAppMessagingApi?) -> Void)
```

**Parameters:**

- `callback`: A callback that receives the MobileAppMessaging Module when it’s operational and ready.

---

## Registration Methods

### `setRegistrationCallback(_:)`

Register a callback that will be notified when Registration related events happen @param registrationCallback closure to be provided when registration event occurs

```swift
public func setRegistrationCallback(_ registrationCallback: @escaping (Dictionary<AnyHashable, Any>) -> Void)
```

---

### `unsetRegistrationCallback()`

Removes the registration callback

```swift
public func unsetRegistrationCallback()
```

---

### `deviceIdentifier()`

Returns the unique identifier associated with the device.

```swift
public func deviceIdentifier() -> String?
```

**Returns:** A `String` representing the device identifier, or `nil` if unavailable.

---

## Feature Toggle Methods

### `setAnalyticsEnabled(_:)`

Developer override to set the state of analytics enablement. If set false, the SDK will stop tracking analytics and also purges all the analytics stored locally. This value takes precedence over the config setting which is passed during the SDK initialization.

```swift
public func setAnalyticsEnabled(_ enabled: Bool)
```

---

### `isAnalyticsEnabled()`

The current state of the Analytics enablement override

```swift
public func isAnalyticsEnabled() -> Bool
```

**Returns:** A BOOL value of the Analytics enablement override considering config setting .

---
