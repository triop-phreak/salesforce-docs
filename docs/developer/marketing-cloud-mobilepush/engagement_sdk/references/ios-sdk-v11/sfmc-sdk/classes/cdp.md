---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d37bbf7ed43858ccc51556e0980eeeef7833d48b23e1bacda67676f5eb97cb0
title: CDP
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/ios-sdk-v11/sfmc-sdk/classes/cdp.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/cdp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9069b29576a8da7f9092efcef9a38af6e6078d80a8fe94f7269c83afe7346798
products:
  - Marketing Cloud Engagement
---
# CDP

`Class`

Provides the CDP module status, identity, consent, and location. Access this class through `SFMCSdk.cdp`.

## Declaration

```swift
@objc(SFMCSdkCDP)
public final class CDP : NSObject, CdpInterface, SFMCModuleApi

@objc
public func getStatus() -> ModuleStatus

public func getIdentity() -> ModuleIdentity?

public func getConsent() -> Consent

public func setConsent(consent: Consent)

public func setLocation(coordinates: Coordinates?, expiresIn: Int)
```

## Methods

### `getStatus()`

```swift
@objc
public func getStatus() -> ModuleStatus
```

---

### `getIdentity()`

```swift
public func getIdentity() -> ModuleIdentity?
```

---

### `getConsent()`

Returns the current consent state of the CDP module.

```swift
public func getConsent() -> Consent
```

**Returns:** The current `Consent` value: `.optIn`, `.optOut`, or `.pending`.

---

### `setConsent(consent:)`

Sets the consent state of the CDP module. When consent is `.optIn`, the SDK sends events to Data 360, including any events queued while consent was `.pending`. When consent is `.optOut`, the SDK ignores new events and deletes queued events.

```swift
public func setConsent(consent: Consent)
```

**Parameters:**

- `consent`: The consent state to set, either `.optIn` or `.optOut`. You can't set `.pending`, which is the default state.

---

### `setLocation(coordinates:expiresIn:)`

Sets the location coordinates that the SDK adds to events, and how long they stay valid. Until the coordinates expire, the SDK adds the latitude and longitude to event attributes. After they expire, the SDK clears them. Your app requests location permission and provides the coordinates.

```swift
public func setLocation(coordinates: Coordinates?, expiresIn: Int)
```

**Parameters:**

- `coordinates`: The latitude and longitude to add to events. To clear the location immediately, pass `nil` and set `expiresIn` to `0`.
- `expiresIn`: The number of seconds until the coordinates expire.

---
