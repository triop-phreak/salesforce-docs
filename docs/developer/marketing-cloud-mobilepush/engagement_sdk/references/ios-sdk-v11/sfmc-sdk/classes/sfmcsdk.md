---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 587ce8b061056f1ead990497d067c589b1c6e73982bc35a99afdcaebdf05aea6
title: SFMCSdk
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/ios-sdk-v11/sfmc-sdk/classes/sfmcsdk.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/sfmcsdk.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a4ec0bd65846fb2997a6ab73e36f628572d1a54e8fdbb282747613a530efb04
products:
  - Marketing Cloud Engagement
---
# SFMCSdk

`Class`

The main entry point for the SFMC SDK. Use `SFMCSdk` to initialize the SDK and its modules, access the CDP, Personalization, and Identity modules, configure logging and file protection, and track events.

## Declaration

```swift
@objc(SFMCSdk)
public final class SFMCSdk : NSObject

@objc
public static var cdp: CDP

@objc
public static var personalization: PERSONALIZATION

@objc
public static let identity: Identity

@objc
public static func initializeSdk(_ configuration: Config, completion: ((_ status: [ModuleInitStatus]) -> Void)? = nil)

@objc
public static func state() -> String

@objc
public static func setLogger(logLevel: LogLevel, logOutputter: LogOutputter? = LogOutputter())

public static func setLogger(logLevel: LogLevel, logOutputter: LogOutputter? = LogOutputter(), filters: [LoggerCategory] = [LoggerCategory]())

@objc
public static func getLogLevel() -> LogLevel

@objc
public static func clearLoggerFilters()

@objc
public static func setFileProtectionType(fileProtectionType: FileProtectionType?)

@objc
public static func fileProtectionType() -> FileProtectionType?

@objc
public static func requestPersonalizationSdk(_ callback: @escaping () -> Void)

@objc
public static func requestCdpSdk(_ callback: @escaping (_ cdp: CdpInterface) -> Void)

@objc
public static func track(event: Event)

@objc
public static func sendImmediate(event: Event)

@objc
public static func flush()
```

## SFMCSDK Modules

### `cdp`

```swift
@objc
public static var cdp: CDP
```

---

### `personalization`

```swift
@objc
public static var personalization: PERSONALIZATION
```

---

### `identity`

```swift
@objc
public static let identity: Identity
```

---

## SFMCSDK Methods

### `initializeSdk(_:completion:)`

Starts the SDK with the specified configuration. When initialization finishes, the SDK calls `completion` with a `ModuleInitStatus` for each module, which reports whether that module initialized successfully.

```swift
@objc
public static func initializeSdk(_ configuration: Config, completion: ((_ status: [ModuleInitStatus]) -> Void)? = nil)
```

---

### `state()`

Returns a JSON snapshot of the SDK state for diagnostics. The snapshot includes the state of each module: `cdp`, `engagement`, `personalization`, `pushFeature`, `mobileAppMessaging`, and `inappMessagingFeature`.

```swift
@objc
public static func state() -> String
```

---

## Logger Methods

### `setLogger(logLevel:logOutputter:)`

```swift
@objc
public static func setLogger(logLevel: LogLevel, logOutputter: LogOutputter? = LogOutputter())
```

---

### `setLogger(logLevel:logOutputter:filters:)`

Sets the log level and log outputter, and restricts logging to the specified filters. The SDK drops messages from subsystems and categories that aren't in `filters`.

```swift
public static func setLogger(logLevel: LogLevel, logOutputter: LogOutputter? = LogOutputter(), filters: [LoggerCategory] = [LoggerCategory]())
```

---

### `getLogLevel()`

```swift
@objc
public static func getLogLevel() -> LogLevel
```

---

### `clearLoggerFilters()`

Removes all logger filters so that the SDK logs every subsystem and category again.

```swift
@objc
public static func clearLoggerFilters()
```

---

## File Protection Helpers

### `setFileProtectionType(fileProtectionType:)`

Provides a way to set/override the Protection level for File system

```swift
@objc
public static func setFileProtectionType(fileProtectionType: FileProtectionType?)
```

**Parameters:**

- `fileProtectionType`: The `FileProtectionType` to use. Possible values: `NSFileProtectionComplete`, `NSFileProtectionCompleteUnlessOpen`, `NSFileProtectionCompleteUntilFirstUserAuthentication`, and `NSFileProtectionNone`.

---

### `fileProtectionType()`

Returns File protection type set by the SDK or overridden value by the consuming application

```swift
@objc
public static func fileProtectionType() -> FileProtectionType?
```

---

## SDK Getters

### `requestPersonalizationSdk(_:)`

Requests the Personalization Module/SDK when it’s operational and safe to use. The provided callback will be invoked when Personalization is ready. The host app shouldn’t normally need to use this, as the Personalization module itself already does this for async operations, like fetching decisions/personalization. As Personalization intentionally doesn’t expose much functionality to the base SFMCSdk, one could use `PersonalizationModule.shared` within the callback code to use module-specific functionality.

```swift
@objc
public static func requestPersonalizationSdk(_ callback: @escaping () -> Void)
```

**Parameters:**

- `callback`: The callback to run when Personalization is ready.

---

### `requestCdpSdk(_:)`

Requests the CDP Module/SDK when it’s operational and safe to use. The provided callback will be invoked when CDP Is ready.

```swift
@objc
public static func requestCdpSdk(_ callback: @escaping (_ cdp: CdpInterface) -> Void)
```

**Parameters:**

- `callback`: The callback to run when CDP is ready.

---

## User Triggered Events

### `track(event:)`

Tracks a custom event which are dispatched to all registered SDK modules. Events are processed asynchronously and may be batched before being sent to the network. Use [sendImmediate] for time-sensitive events that should bypass normal queuing.

```swift
@objc
public static func track(event: Event)
```

**Parameters:**

- `event`: Custom event to track.

---

### `sendImmediate(event:)`

Tracks a custom event at high priority and schedules it to be sent to the server along with any other pending events in the queue. Unlike [track], this attempts to deliver queued events promptly rather than waiting for the next scheduled interval. This API is subject to SDK guardrails — there is a 60-second throttling period between consecutive calls. Use it only when timely delivery is important.

```swift
@objc
public static func sendImmediate(event: Event)
```

**Parameters:**

- `event`: Custom event to track at high priority.

---

### `flush()`

Schedules a flush of any queued events. The flush is subject to SDK guardrails — notably, a 60-second throttling period between consecutive flush calls. If a flush was recently performed, the request will be deferred until the throttle window has elapsed. Use this only when prompt delivery is critical. Calling it frequently will not accelerate delivery and may be throttled by the SDK.

```swift
@objc
public static func flush()
```

---
