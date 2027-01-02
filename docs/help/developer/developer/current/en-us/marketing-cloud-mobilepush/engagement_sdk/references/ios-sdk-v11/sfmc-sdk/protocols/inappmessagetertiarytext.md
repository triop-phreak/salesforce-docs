---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1bb5174adefbb61d18b89c9b5887b9024fe9b82f01bcb057bc99fbe08b18dc7
title: InAppMessageTertiaryText
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/ios-sdk-v11/sfmc-sdk/protocols/inappmessagetertiarytext.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/inappmessagetertiarytext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bbfda0ac5f0ea9ea7cbd5e330f55a224aa9a6d38d4bb67e93714452461cb7f75
products:
  - Marketing Cloud Engagement
---
# InAppMessageTertiaryText

`Protocol`

## Declaration

```swift
@objc(SFMCSdkInAppMessageTertiaryText)
public protocol InAppMessageTertiaryText

var text: String? { get }

var alignment: InAppMessageAlignment { get }

var fontFamily: String? { get }

var fontSize: InAppMessageSize { get }

var fontStyle: String? { get }

var fontColor: String? { get }

var margin: InAppMessageSpacing? { get }

var additionalMargin: InAppMessageSpacing? { get }

var hyperlinks: [String]? { get }

var linkColor: String? { get }
```

## Cases

### `text`

```swift
var text: String? { get }
```

---

### `alignment`

```swift
var alignment: InAppMessageAlignment { get }
```

---

### `fontFamily`

```swift
var fontFamily: String? { get }
```

---

### `fontSize`

```swift
var fontSize: InAppMessageSize { get }
```

---

### `fontStyle`

```swift
var fontStyle: String? { get }
```

---

### `fontColor`

```swift
var fontColor: String? { get }
```

---

### `margin`

```swift
var margin: InAppMessageSpacing? { get }
```

---

### `additionalMargin`

```swift
var additionalMargin: InAppMessageSpacing? { get }
```

---

### `hyperlinks`

```swift
var hyperlinks: [String]? { get }
```

---

### `linkColor`

```swift
var linkColor: String? { get }
```

---
