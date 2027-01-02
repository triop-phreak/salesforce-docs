---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c344d99ec13acbb114f3ca117d93e6a3a64eb0e652d2a07c0c80aaa18461a55e
title: CustomEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/ios-sdk-v11/sfmc-sdk/classes/customevent.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/customevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 975697c3613fc1d7a34ed367188201541560a892e7653d9dc2a24fbf087dd3b0
products:
  - Marketing Cloud Engagement
---
# CustomEvent

`Class`

Represents a custom event. Create an event with `init(name:attributes:)`, and then track it with `SFMCSdk.track(event:)` or `SFMCSdk.sendImmediate(event:)`.

## Declaration

```swift
@objc(SFMCSdkCustomEvent)
public final class CustomEvent : NSObject, UserEvent

public let id: String

public let name: String

public let category: EventCategory

public let attributes: [String : Any]?

public let userId: String?

@objc
public let priority: CustomEventPriority

@objc
public convenience init?(name: String, attributes: [String : Any]? = nil)
```

## Properties

### `id`

```swift
public let id: String
```

---

### `name`

```swift
public let name: String
```

---

### `category`

```swift
public let category: EventCategory
```

---

### `attributes`

```swift
public let attributes: [String : Any]?
```

---

### `userId`

```swift
public let userId: String?
```

---

### `priority`

Priority for this custom event (default: low). Read-only; can be used by MAM and other modules for handling. Only SFMCSDK can set this when creating events.

```swift
@objc
public let priority: CustomEventPriority
```

---

## Initializers

### `init(name:attributes:)`

Creates a custom event with the given name and optional attributes. Priority is always low when using this initializer.

```swift
@objc
public convenience init?(name: String, attributes: [String : Any]? = nil)
```

**Parameters:**

- `name`: Event name (can't be empty, whitespace-only, or start with `$`).
- `attributes`: Optional key-value attributes (keys must not start with `$` or contain `.`).

---
