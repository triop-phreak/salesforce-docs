---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea07ef1f62c7c487838e240c2cea3c2107e5bc63239c6f8cfed7918829d85c66
title: InAppMessageButtonActionType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/ios-sdk-v11/sfmc-sdk/enums/inappmessagebuttonactiontype.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/inappmessagebuttonactiontype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04e2e4ea39adb9776a93c4ca060ad43dea102b56e1cab4411a8f9f6d00cac8e7
products:
  - Marketing Cloud Engagement
---
# InAppMessageButtonActionType

`Enumeration`

## Declaration

```swift
@objc(SFMCSdkInAppMessageButtonActionType)
public enum InAppMessageButtonActionType : Int

case unknown = -1

case close = 0

case url

case pushSettings

case locationSettings

case pushPermission
```

## Cases

### `unknown`

Represents an unsupported or unrecognized button action type.

```swift
case unknown = -1
```

---

### `close`

```swift
case close = 0
```

---

### `url`

```swift
case url
```

---

### `pushSettings`

```swift
case pushSettings
```

---

### `locationSettings`

```swift
case locationSettings
```

---

### `pushPermission`

```swift
case pushPermission
```

---
