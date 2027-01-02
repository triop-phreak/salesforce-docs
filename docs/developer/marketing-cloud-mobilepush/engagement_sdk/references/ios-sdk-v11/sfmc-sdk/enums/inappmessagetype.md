---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51ee8c0c14f3e1f7b2740c32b9fae3fc95e8a4cd9fdabf4bbc32816e83690ac1
title: InAppMessageType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/ios-sdk-v11/sfmc-sdk/enums/inappmessagetype.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/inappmessagetype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 485e61b4258999d78a6e81b2d7f28f6c4488dd1e7a1881af8184671533d22f18
products:
  - Marketing Cloud Engagement
---
# InAppMessageType

`Enumeration`

## Declaration

```swift
@objc(SFMCSdkInAppMessageType)
public enum InAppMessageType : Int

case unknown = -1

case bannerTop = 0

case bannerBottom

case fullImageFill

case full

case modal

case pushPrimer
```

## Cases

### `unknown`

Represents an unsupported or unrecognized message type.

```swift
case unknown = -1
```

---

### `bannerTop`

```swift
case bannerTop = 0
```

---

### `bannerBottom`

```swift
case bannerBottom
```

---

### `fullImageFill`

```swift
case fullImageFill
```

---

### `full`

```swift
case full
```

---

### `modal`

```swift
case modal
```

---

### `pushPrimer`

```swift
case pushPrimer
```

---
